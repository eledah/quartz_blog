import { createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";

const API = "https://storage.arvanapis.ir/v1";
const BUCKET = process.env.ARVAN_BUCKET || "eledah-blog";
const API_KEY = process.env.ARVAN_API_KEY;
const SITE_DIR = process.env.SITE_DIR || "public";
const CONCURRENCY = Number(process.env.UPLOAD_CONCURRENCY || 8);

if (!API_KEY) {
  console.error("ARVAN_API_KEY is not set");
  process.exit(1);
}

const AUTH_HEADERS = { Authorization: `Apikey ${API_KEY}` };

const MIME_BY_EXT = {
  html: "text/html; charset=utf-8",
  htm: "text/html; charset=utf-8",
  css: "text/css; charset=utf-8",
  js: "application/javascript; charset=utf-8",
  mjs: "application/javascript; charset=utf-8",
  json: "application/json; charset=utf-8",
  map: "application/json; charset=utf-8",
  webmanifest: "application/manifest+json; charset=utf-8",
  xml: "application/xml; charset=utf-8",
  txt: "text/plain; charset=utf-8",
  md: "text/markdown; charset=utf-8",
  yaml: "text/yaml; charset=utf-8",
  yml: "text/yaml; charset=utf-8",
  csv: "text/csv; charset=utf-8",
  svg: "image/svg+xml",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  avif: "image/avif",
  ico: "image/x-icon",
  woff: "font/woff",
  woff2: "font/woff2",
  ttf: "font/ttf",
  otf: "font/otf",
  eot: "application/vnd.ms-fontobject",
  pdf: "application/pdf",
  mp4: "video/mp4",
  webm: "video/webm",
  mp3: "audio/mpeg",
  wasm: "application/wasm",
  zip: "application/zip",
};

function mimeFor(key) {
  const ext = path.extname(key).slice(1).toLowerCase();
  return MIME_BY_EXT[ext] || "application/octet-stream";
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function request(url, options = {}, attempts = 5) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const response = await fetch(url, options);
      if ((response.status === 429 || response.status >= 500) && attempt < attempts) {
        await response.arrayBuffer().catch(() => {});
        await sleep(500 * 2 ** (attempt - 1));
        continue;
      }
      return response;
    } catch (error) {
      lastError = error;
      if (attempt < attempts) await sleep(500 * 2 ** (attempt - 1));
    }
  }
  throw lastError;
}

async function api(pathname, { method = "GET", body } = {}) {
  const headers = { ...AUTH_HEADERS };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const response = await request(API + pathname, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(`${method} ${pathname} -> ${response.status} ${text.slice(0, 500)}`);
  }
  if (response.status === 204) return null;
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

async function listExistingObjects() {
  const objects = new Map();
  let token;
  do {
    const query = token ? `?continuationToken=${encodeURIComponent(token)}` : "";
    const response = await api(`/buckets/${BUCKET}/objects${query}`);
    for (const object of response?.data ?? []) {
      objects.set(object.key, object);
    }
    token = response?.meta?.pagination?.nextPageToken ?? null;
  } while (token);
  return objects;
}

async function walk(dir, baseDir = dir, out = []) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(fullPath, baseDir, out);
    } else if (entry.isFile()) {
      const key = path.relative(baseDir, fullPath).split(path.sep).join("/");
      out.push({ key, fullPath });
    }
  }
  return out;
}

async function uploadFile(key, buffer, contentType) {
  const init = await api("/uploads", {
    method: "POST",
    body: {
      bucketName: BUCKET,
      objectName: key,
      contentType,
      size: buffer.byteLength,
      isPublic: true,
    },
  });
  const info = init?.data ?? {};
  if (info.isMultiPartUpload || !info.singlePartUploadInfo?.url) {
    throw new Error(`unsupported/multipart upload for ${key} (files over 50 MB cannot use this path)`);
  }
  const single = info.singlePartUploadInfo;
  const headers = {};
  for (const [name, value] of Object.entries(single.headers ?? {})) {
    const lower = name.toLowerCase();
    // Host and Content-Length are set by fetch from the URL and the Buffer body.
    if (lower === "host" || lower === "content-length") continue;
    headers[name] = value;
  }
  if (!Object.keys(headers).some((name) => name.toLowerCase() === "content-type")) {
    headers["Content-Type"] = contentType;
  }
  const put = await request(single.url, { method: "PUT", headers, body: buffer });
  if (!put.ok) {
    const text = await put.text().catch(() => "");
    throw new Error(`PUT ${key} -> ${put.status} ${text.slice(0, 300)}`);
  }
}

async function runPool(items, worker, concurrency) {
  let next = 0;
  const runners = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (true) {
      const index = next++;
      if (index >= items.length) return;
      await worker(items[index], index);
    }
  });
  await Promise.all(runners);
}

async function main() {
  await fs.access(path.join(SITE_DIR, "index.html"));
  console.log(`Syncing ${SITE_DIR}/ to bucket "${BUCKET}" ...`);
  const existing = await listExistingObjects();
  const files = await walk(SITE_DIR);

  // Quartz emits clean URLs (e.g. /essays/name) but writes essays/name.html.
  // S3-style static websites don't rewrite extensionless paths to .html, so
  // also upload each non-index HTML page under its extensionless key. This
  // keeps URLs and their relative asset links identical to GitHub Pages.
  const objects = [];
  const seenKeys = new Set();
  const addObject = (key, fullPath, contentType) => {
    if (seenKeys.has(key)) return;
    seenKeys.add(key);
    objects.push({ key, fullPath, contentType });
  };
  for (const file of files) {
    const contentType = mimeFor(file.key);
    addObject(file.key, file.fullPath, contentType);
    if (file.key.endsWith(".html") && path.posix.basename(file.key) !== "index.html") {
      addObject(file.key.slice(0, -5), file.fullPath, contentType);
    }
  }

  let uploaded = 0;
  let skipped = 0;
  const failures = [];

  await runPool(
    objects,
    async (object) => {
      try {
        const buffer = await fs.readFile(object.fullPath);
        const md5 = createHash("md5").update(buffer).digest("hex");
        const old = existing.get(object.key);
        const oldEtag = String(old?.etag ?? "").replaceAll('"', "");
        if (old && Number(old.size) === buffer.byteLength && oldEtag === md5) {
          skipped++;
          return;
        }
        await uploadFile(object.key, buffer, object.contentType);
        uploaded++;
        if (uploaded % 50 === 0) console.log(`uploaded ${uploaded}/${objects.length}`);
      } catch (error) {
        failures.push(`${object.key}: ${error.message}`);
      }
    },
    CONCURRENCY,
  );

  if (failures.length) {
    console.error(`Failed to upload ${failures.length} object(s):`);
    for (const failure of failures.slice(0, 20)) console.error(`  ${failure}`);
    process.exit(1);
  }

  const stale = [...existing.keys()].filter((key) => !seenKeys.has(key));
  for (let i = 0; i < stale.length; i += 100) {
    await api(`/buckets/${BUCKET}/objects`, {
      method: "POST",
      body: { objectNames: stale.slice(i, i + 100) },
    });
  }

  console.log(
    `Done. files=${files.length} objects=${objects.length} uploaded=${uploaded} unchanged=${skipped} deleted=${stale.length}`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
