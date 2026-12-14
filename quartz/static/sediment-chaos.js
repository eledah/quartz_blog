/* SEDIMENT-STIRRING CHAOS PARODY LAYER
 * Deliberately obnoxious late-90s popup hell. Scoped to one note and mounted
 * from Head.tsx on every page so SPA navigation can enter/leave cleanly.
 */
(() => {
  "use strict"

  const SLUG = "notes/sediment-stirring"
  const EMOJIS = ["🥤", "🌪️", "💥", "🫧", "🌈", "⚡", "🔥", "🌀", "😵‍💫", "🧪", "🍋", "💀", "👁️", "✨", "🚀", "🎉", "💸", "🧨", "🪩", "🍕"]
  const TRAIL = ["🫧", "✨", "⚡", "💥", "🌈", "🔥", "🌀", "🥤"]
  const TOASTS = [
    "💥 تکان دادیش! نوشابه‌ت ترکید!",
    "🎁 تبریک! برندهٔ ۰ ریال شدی!",
    "🚨 هشدار: آشوب به سطح بحرانی رسید!",
    "🫧 خاکشیر در حال جوشیدن است...",
    "📢 لطفاً پاپ‌آپ‌ها را مسدود نکنید!",
    "💾 ادامهٔ مطلب در حال دانلود است...",
    "😵‍💫 چشمانت را ببند، ادامه دارد!",
  ]
  const MARQUEE =
    "💥 هر چی بلدی رو بریز دور 💥 خاکشیر رو هم بزن 💥 نوشابه رو تکان بده 💥 اینجا هیچ‌چیز مهم نیست 💥 فقط آشوب 💥 "
  const POPUPS = [
    {
      title: "🎁 برنده شدی!!!",
      body: "<strong>شما برندهٔ یک لیوان خاکشیر مجازی شدید!</strong><br>برای دریافت جایزه فوراً کلیک کنید.",
      primary: "گرفتن جایزه",
      secondary: "بعداً",
      toast: "🎉 جایزه‌ات را در پاپ‌آپ بعدی پیدا کن!",
    },
    {
      title: "⚠️ هشدار ویروس!",
      body: "<strong>کامپیوتر شما ۹۹ ویروس دارد!</strong><br>شاید هم ۱۰۰ تا. نمی‌دانیم. لطفاً نگران باشید.",
      primary: "پاک‌سازی فوری",
      secondary: "نگران شدم",
      toast: "🛡️ ویروس‌ها با موفقیت بیشتر شدند!",
    },
    {
      title: "📥 دانلود ادامه مطلب",
      body: "<strong>ادامهٔ این مطلب آمادهٔ دانلود است!</strong><br>حجم: ۸ مگابایت. سرعت: خیلی کم.",
      primary: "دانلود رایگان",
      secondary: "نمی‌خواهم",
      toast: "📥 دانلود شروع شد... و همین‌جا تمام شد!",
    },
    {
      title: "💰 درآمد دلاری در خانه!",
      body: "<strong>با یک ترفند عجیب روزی ۳ میلیون تومان!</strong><br>فقط به اینترنت و یک کیبورد نیاز دارید.",
      primary: "شروع کن!",
      secondary: "شوخی می‌کنی؟",
      toast: "💸 حساب بانکی‌تان به سرعت خالی شد!",
    },
    {
      title: "💬 پشتیبانی آنلاین",
      body: "<strong>سلام! چرا آفلاین هستی؟</strong><br>ما ۲۴ ساعته بیداریم. حتی وقتی خوابیم.",
      primary: "چت کن",
      secondary: "ببندش",
      toast: "💬 پشتیبان: سلام! سلام! سلام!",
    },
    {
      title: "🚀 اینترنت شما سریع شد",
      body: "<strong>اینترنت شما ۳ برابر سریع‌تر شد!</strong><br>باور نمی‌کنی؟ پس چرا صفحه دارد می‌جنبد؟",
      primary: "تست کن",
      secondary: "نمی‌فهمم",
      toast: "🚀 سرعت اینترنت: خیلی زیاد یا خیلی کم!",
    },
    {
      title: "🍕 پیتزا رایگان",
      body: "<strong>یک پیتزای مجازی رایگان دریافت کنید!</strong><br>ارسال فقط تا ۵۰۰ سال آینده.",
      primary: "سفارش پیتزا",
      secondary: "گرسنه نیستم",
      toast: "🍕 سفارش ثبت شد! (هیچ پیتزایی نیامد)",
    },
    {
      title: "🧠 تست هوش سریع",
      body: "<strong>ضریب هوشی شما ۱۹۹ است!</strong><br>برای دیدن نتیجه، ۴۷ پاپ‌آپ دیگر را ببندید.",
      primary: "دیدن نتیجه",
      secondary: "بی‌خیال",
      toast: "🧠 نتیجه: شما در حال خواندن این صفحه‌اید!",
    },
  ]
  const ADS = [
    { title: "چربی شکم را در ۳ روز آب کنید!", offer: "با خاکشیر!" },
    { title: "یک ترفند عجیب برای افزایش عمر باتری", offer: "فوری!" },
    { title: "دانلود آهنگ جدید بدون فیلتر", offer: "همین حالا!" },
    { title: "کسب درآمد دلاری در خانه!", offer: "بدون سرمایه!" },
    { title: "راز جوانی مادربزرگ‌ها", offer: "شگفت‌انگیز است!" },
    { title: "این عکس را باور نخواهید کرد", offer: "۱۰۰٪ واقعی!" },
  ]

  let state = null

  const rand = (min, max) => min + Math.random() * (max - min)
  const randInt = (min, max) => Math.floor(rand(min, max + 1))
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

  function isTarget() {
    return !!document.body && document.body.dataset.slug === SLUG
  }

  function make(tag, className, html) {
    const el = document.createElement(tag)
    if (className) el.className = className
    if (html !== undefined) el.innerHTML = html
    el.setAttribute("data-chaos", "1")
    return el
  }

  function check() {
    if (isTarget()) {
      mount()
    } else if (state) {
      destroy()
    }
  }

  function mount() {
    if (state || !isTarget()) return
    const ac = new AbortController()
    const signal = ac.signal
    const originalTitle = document.title
    const s = {
      ac,
      originalTitle,
      raf: 0,
      intervals: new Set(),
      timeouts: new Set(),
      popups: [],
      ads: [],
      buttons: [],
      popupLimit: 8,
      audioOn: true,
      audio: null,
      vortex: false,
      hue: randInt(0, 360),
      mouse: { x: innerWidth / 2, y: innerHeight / 2 },
      burst: [],
      topbar: null,
      progress: null,
      flash: null,
      toast: null,
      cursor: null,
      loaderLabel: null,
      counter: null,
      popupTimer: null,
      chaosTimer: null,
      titleTimer: null,
      lastTrail: { x: 0, y: 0 },
      keys: "",
    }
    state = s
    document.body.classList.add("chaos-page")

    function later(fn, ms) {
      const id = setTimeout(() => {
        s.timeouts.delete(id)
        if (state === s) fn()
      }, ms)
      s.timeouts.add(id)
      return id
    }

    function every(fn, ms) {
      const id = setInterval(() => {
        if (state === s && !document.hidden) fn()
      }, ms)
      s.intervals.add(id)
      return id
    }

    // ---------------------------------------------------------------- canvas
    const canvas = make("canvas")
    canvas.id = "chaos-bg"
    document.body.prepend(canvas)
    const ctx = canvas.getContext("2d")
    let W = innerWidth
    let H = innerHeight
    let DPR = 1
    let bubbles = []
    let sediment = []

    function resetParticles() {
      bubbles = Array.from({ length: 120 }, () => ({
        x: rand(0, W),
        y: rand(0, H),
        r: rand(2, 11),
        speed: rand(25, 110),
        wobble: rand(0, Math.PI * 2),
        hue: randInt(0, 360),
        alpha: rand(0.25, 0.85),
      }))
      sediment = Array.from({ length: 90 }, () => ({
        x: rand(0, W),
        y: rand(0, H),
        r: rand(0.8, 3.2),
        a: rand(0, Math.PI * 2),
        speed: rand(0.2, 1.4),
        hue: randInt(0, 360),
      }))
    }

    function resize() {
      W = innerWidth
      H = innerHeight
      DPR = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(W * DPR)
      canvas.height = Math.floor(H * DPR)
      canvas.style.width = W + "px"
      canvas.style.height = H + "px"
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0)
      resetParticles()
      s.popups.forEach((p) => {
        p.w = p.el.offsetWidth
        p.h = p.el.offsetHeight
      })
      s.buttons.forEach((b) => {
        b.w = b.el.offsetWidth
        b.h = b.el.offsetHeight
      })
    }

    resize()
    window.addEventListener("resize", resize, { signal, passive: true })

    function addBurst(x, y, count, power = 1) {
      for (let i = 0; i < count; i++) {
        const a = rand(0, Math.PI * 2)
        const sp = rand(60, 420) * power
        s.burst.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          r: rand(1.5, 7),
          life: 0,
          maxLife: rand(0.45, 1.25),
          hue: randInt(0, 360),
        })
      }
      if (s.burst.length > 900) s.burst.splice(0, s.burst.length - 900)
    }

    let lastT = performance.now()
    function draw(now) {
      if (state !== s) return
      const dt = Math.min(0.05, (now - lastT) / 1000)
      lastT = now

      ctx.globalCompositeOperation = "source-over"
      ctx.fillStyle = "rgba(5, 1, 10, 0.22)"
      ctx.fillRect(0, 0, W, H)
      ctx.globalCompositeOperation = "lighter"

      // Swirling sediment dots
      for (const p of sediment) {
        p.a += p.speed * dt * (s.vortex ? 7 : 1.2)
        const pull = s.vortex ? 140 : 40
        const dx = s.mouse.x - p.x
        const dy = s.mouse.y - p.y
        const dist = Math.hypot(dx, dy) || 1
        if (dist < 180) {
          p.x -= (dx / dist) * (180 - dist) * dt * 0.9
          p.y -= (dy / dist) * (180 - dist) * dt * 0.9
        }
        p.x += Math.cos(p.a + p.speed) * pull * dt
        p.y += Math.sin(p.a) * pull * dt
        if (p.x < -20) p.x = W + 20
        if (p.x > W + 20) p.x = -20
        if (p.y < -20) p.y = H + 20
        if (p.y > H + 20) p.y = -20
        ctx.fillStyle = `hsla(${p.hue}, 100%, 65%, 0.75)`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Soda bubbles rising
      for (const b of bubbles) {
        b.y -= b.speed * dt * (s.vortex ? 1.8 : 1)
        b.wobble += dt * rand(2, 5)
        b.x += Math.sin(b.wobble) * 0.7
        if (b.y < -30) {
          b.y = H + rand(20, 120)
          b.x = rand(0, W)
          b.hue = randInt(0, 360)
        }
        const alpha = 0.25 + Math.abs(Math.sin(b.wobble)) * 0.55
        ctx.strokeStyle = `hsla(${b.hue}, 100%, 70%, ${alpha * b.alpha})`
        ctx.fillStyle = `hsla(${b.hue}, 100%, 60%, ${alpha * 0.22})`
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()
        ctx.fillStyle = `hsla(${b.hue}, 100%, 95%, ${alpha * 0.8})`
        ctx.beginPath()
        ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, Math.max(0.6, b.r * 0.22), 0, Math.PI * 2)
        ctx.fill()
      }

      // Click explosions
      for (let i = s.burst.length - 1; i >= 0; i--) {
        const p = s.burst[i]
        p.life += dt
        if (p.life >= p.maxLife) {
          s.burst.splice(i, 1)
          continue
        }
        p.vy += 420 * dt
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.vx *= 1 - dt * 0.8
        p.vy *= 1 - dt * 0.25
        const t = 1 - p.life / p.maxLife
        ctx.fillStyle = `hsla(${p.hue}, 100%, 65%, ${t})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * t + 0.5, 0, Math.PI * 2)
        ctx.fill()
      }

      // Chaos control buttons drift around like escaped toolbar icons
      for (const b of s.buttons) {
        const slow = b.hover ? 0.12 : 1
        b.x += b.vx * dt * slow
        b.y += b.vy * dt * slow
        if (b.x < 8) {
          b.x = 8
          b.vx = Math.abs(b.vx)
        } else if (b.x + b.w > W - 8) {
          b.x = Math.max(8, W - b.w - 8)
          b.vx = -Math.abs(b.vx)
        }
        if (b.y < 54) {
          b.y = 54
          b.vy = Math.abs(b.vy)
        } else if (b.y + b.h > H - 46) {
          b.y = Math.max(54, H - b.h - 46)
          b.vy = -Math.abs(b.vy)
        }
        b.el.style.left = b.x + "px"
        b.el.style.top = b.y + "px"
      }

      // Popups drift and bounce around the viewport
      const topBound = 50
      const bottomBound = H - 42
      for (const p of s.popups) {
        p.x += p.vx * dt
        p.y += p.vy * dt
        if (p.x < 4) {
          p.x = 4
          p.vx = Math.abs(p.vx)
        } else if (p.x + p.w > W - 4) {
          p.x = Math.max(4, W - p.w - 4)
          p.vx = -Math.abs(p.vx)
        }
        if (p.y < topBound) {
          p.y = topBound
          p.vy = Math.abs(p.vy)
        } else if (p.y + p.h > bottomBound) {
          p.y = Math.max(topBound, bottomBound - p.h)
          p.vy = -Math.abs(p.vy)
        }
        p.el.style.left = p.x + "px"
        p.el.style.top = p.y + "px"
      }

      s.raf = requestAnimationFrame(draw)
    }
    s.raf = requestAnimationFrame(draw)

    // -------------------------------------------------------------- top bars
    const topbar = make("div", "chaos-topbar")
    const track = make("div", "chaos-marquee-track")
    track.innerHTML = `<span>${MARQUEE}</span><span>${MARQUEE}</span>`
    topbar.appendChild(track)
    const progress = make("div", "chaos-progress")
    topbar.appendChild(progress)
    document.body.appendChild(topbar)
    s.topbar = topbar
    s.progress = progress

    const bottombar = make("div", "chaos-bottombar")
    const btrack = make("div", "chaos-marquee-track")
    btrack.innerHTML = `<span>⚠️ توجه: این صفحه کاملاً واقعی است ⚠️ &nbsp; 💾 لطفاً تا پایان صبر کنید 💾 &nbsp; 🚧 در حال ساخت 🚧 &nbsp; ${MARQUEE}</span><span>⚠️ توجه: این صفحه کاملاً واقعی است ⚠️ &nbsp; 💾 لطفاً تا پایان صبر کنید 💾 &nbsp; 🚧 در حال ساخت 🚧 &nbsp; ${MARQUEE}</span>`
    bottombar.appendChild(btrack)
    document.body.appendChild(bottombar)

    function updateProgress() {
      const max = document.documentElement.scrollHeight - innerHeight
      const pct = max > 0 ? clamp((scrollY / max) * 100, 0, 100) : 0
      progress.style.width = pct.toFixed(1) + "%"
    }
    window.addEventListener("scroll", updateProgress, { signal, passive: true })
    updateProgress()

    // --------------------------------------------------------- sticky widgets
    const starburst = make("div", "chaos-starburst", "🔥<br>تخفیف<br>۱۰۰٪<br>🔥")
    document.body.appendChild(starburst)

    const counter = make("div", "chaos-counter")
    document.body.appendChild(counter)
    s.counter = counter
    let visitor = randInt(1, 999)
    const updateCounter = () => {
      visitor += randInt(1, 17)
      counter.textContent = `VISITORS: ${String(visitor).padStart(6, "0")} 👁️`
    }
    updateCounter()
    every(updateCounter, 650)

    const loader = make("div", "chaos-loader")
    const loaderLabel = make("div", "", "در حال بارگذاری ادامهٔ مطلب...")
    loader.appendChild(loaderLabel)
    loader.appendChild(make("div", "chaos-loader-bar", '<div class="chaos-loader-fill"></div>'))
    document.body.appendChild(loader)
    s.loaderLabel = loaderLabel
    const loadMessages = [
      "در حال بارگذاری ادامهٔ مطلب...",
      "در حال فشرده‌سازی نوشابه...",
      "در حال هم زدن خاکشیر...",
      "لطفاً صبر کنید، ۹۹٪ رفت!",
      "در حال دانلود پاپ‌آپ‌های بیشتر...",
    ]
    let loadIdx = 0
    every(() => {
      loadIdx = (loadIdx + 1) % loadMessages.length
      loaderLabel.textContent = loadMessages[loadIdx]
    }, 2100)

    const cookie = make("div", "chaos-cookie")
    cookie.innerHTML = `<span>🍪 این سایت از کوکی‌ها، خاکشیر و حدود ۴۷ پاپ‌آپ استفاده می‌کند. موافقید؟</span><button type="button">موافقم، ادامه بده!</button>`
    const cookieBtn = cookie.querySelector("button")
    cookieBtn.addEventListener(
      "click",
      () => {
        showToast("🍪 کوکی‌ها پذیرفته شدند! (البته همه‌شان را خوردیم)")
        spawnEmojiRain(18)
        fireFlash(120)
        cookie.style.display = "none"
        spawnPopup()
      },
      { signal },
    )
    document.body.appendChild(cookie)

    const chat = make("div", "chaos-chat", "سلام! 👋<br>من پشتیبان آنلاین هستم.<br>تخفیف ویژه فقط برای تو!")
    chat.addEventListener(
      "click",
      () => {
        showToast("💬 پشتیبان: همین حالا ۳ پاپ‌آپ جدید باز شد!")
        spawnPopup()
        spawnPopup()
      },
      { signal },
    )
    document.body.appendChild(chat)

    // ----------------------------------------------------------- cursor & trail
    const cursor = make("div", "chaos-cursor", "⚡")
    document.body.appendChild(cursor)
    s.cursor = cursor

    function spawnTrail(x, y) {
      const el = make("span", "chaos-trail", pick(TRAIL))
      el.style.left = x + rand(-6, 6) + "px"
      el.style.top = y + rand(-6, 6) + "px"
      el.style.setProperty("--tx", rand(-45, 45) + "px")
      el.style.setProperty("--ty", rand(20, 80) + "px")
      el.style.fontSize = rand(14, 28) + "px"
      document.body.appendChild(el)
      later(() => el.remove(), 950)
    }

    window.addEventListener(
      "pointermove",
      (e) => {
        s.mouse.x = e.clientX
        s.mouse.y = e.clientY
        cursor.style.left = e.clientX + 15 + "px"
        cursor.style.top = e.clientY + 15 + "px"
        const center = document.querySelector(".center")
        if (center) {
          const tx = ((e.clientY / innerHeight) - 0.5) * -2.4
          const ty = ((e.clientX / innerWidth) - 0.5) * 2.4
          center.style.setProperty("--chaos-tilt-x", tx.toFixed(2) + "deg")
          center.style.setProperty("--chaos-tilt-y", ty.toFixed(2) + "deg")
        }
        const dx = e.clientX - s.lastTrail.x
        const dy = e.clientY - s.lastTrail.y
        if (dx * dx + dy * dy > 18 * 18) {
          s.lastTrail.x = e.clientX
          s.lastTrail.y = e.clientY
          spawnTrail(e.clientX, e.clientY)
        }
      },
      { signal, passive: true },
    )

    // ---------------------------------------------------------- flash & toast
    const flash = make("div", "chaos-flash")
    document.body.appendChild(flash)
    s.flash = flash
    const toast = make("div", "chaos-toast")
    document.body.appendChild(toast)
    s.toast = toast
    let toastTimeout = 0

    function fireFlash(ms = 280) {
      flash.classList.remove("fire")
      void flash.offsetWidth
      flash.classList.add("fire")
      later(() => flash.classList.remove("fire"), ms)
    }

    function showToast(text) {
      toast.textContent = text
      toast.classList.remove("show")
      void toast.offsetWidth
      toast.classList.add("show")
      clearTimeout(toastTimeout)
      toastTimeout = setTimeout(() => toast.classList.remove("show"), 1800)
      s.timeouts.add(toastTimeout)
    }

    function shake(ms = 500) {
      document.body.classList.remove("chaos-shaking")
      void document.body.offsetWidth
      document.body.classList.add("chaos-shaking")
      later(() => document.body.classList.remove("chaos-shaking"), ms)
    }

    function spawnEmojiRain(count = 24) {
      for (let i = 0; i < count; i++) {
        const el = make("span", "chaos-emoji-rain", pick(EMOJIS))
        el.style.left = rand(-2, 100) + "vw"
        el.style.fontSize = rand(22, 72) + "px"
        el.style.animationDuration = rand(2.2, 5.2) + "s"
        el.style.animationDelay = rand(0, 0.6) + "s"
        el.style.transform = `rotate(${rand(-40, 40)}deg)`
        document.body.appendChild(el)
        later(() => el.remove(), 6000)
      }
    }

    function spamHeadingsGlitch() {
      const els = document.querySelectorAll(
        ".markdown-preview-view h1, .markdown-preview-view h2, .markdown-preview-view h3, .article-title",
      )
      els.forEach((el) => el.classList.add("chaos-glitch"))
      later(() => els.forEach((el) => el.classList.remove("chaos-glitch")), 1100)
    }

    // --------------------------------------------------------------- popups
    function removePopup(p) {
      const idx = s.popups.indexOf(p)
      if (idx >= 0) s.popups.splice(idx, 1)
      p.el.remove()
    }

    function spawnPopup() {
      if (s.popups.length >= s.popupLimit) removePopup(s.popups[0])
      const data = pick(POPUPS)
      const popup = make("div", "chaos-popup")
      popup.innerHTML = `
        <div class="chaos-popup-title">
          <span>${data.title}</span>
          <button type="button" class="chaos-popup-close" aria-label="بستن">×</button>
        </div>
        <div class="chaos-popup-body">
          <div>${data.body}</div>
          <div class="chaos-popup-actions">
            <button type="button" class="chaos-popup-btn primary">${data.primary}</button>
            <button type="button" class="chaos-popup-btn">${data.secondary}</button>
          </div>
        </div>`
      document.body.appendChild(popup)
      const w = popup.offsetWidth || 300
      const h = popup.offsetHeight || 170
      const obj = {
        el: popup,
        x: rand(12, Math.max(12, innerWidth - w - 12)),
        y: rand(60, Math.max(60, innerHeight - h - 80)),
        w,
        h,
        vx: (Math.random() < 0.5 ? -1 : 1) * rand(25, 75),
        vy: (Math.random() < 0.5 ? -1 : 1) * rand(15, 48),
      }
      popup.style.left = obj.x + "px"
      popup.style.top = obj.y + "px"
      s.popups.push(obj)

      const close = popup.querySelector(".chaos-popup-close")
      close.addEventListener(
        "pointerenter",
        () => {
          const shift = rand(-22, 22)
          close.style.transform = `translate(${shift}px, ${rand(-10, 10)}px)`
        },
        { signal },
      )
      close.addEventListener(
        "click",
        (e) => {
          e.stopPropagation()
          removePopup(obj)
          showToast("😂 فکر کردی بستنش کافیه؟ دو تا دیگه باز شد!")
          spawnPopup()
          spawnPopup()
        },
        { signal },
      )
      popup.querySelectorAll(".chaos-popup-btn").forEach((btn) => {
        btn.addEventListener(
          "click",
          () => {
            showToast(data.toast)
            addBurst(rand(100, innerWidth - 100), rand(100, innerHeight - 100), 40, 1.2)
            fireFlash(180)
            shake(300)
          },
          { signal },
        )
      })
    }

    // ------------------------------------------------------------------- ads
    function spawnAd() {
      const data = pick(ADS)
      const ad = make("div", "chaos-ad", `<b>${data.title}</b>${data.offer} <span>کلیک کن!</span>`)
      ad.style.left = rand(8, Math.max(8, innerWidth - 270)) + "px"
      ad.style.top = rand(90, Math.max(90, innerHeight - 220)) + "px"
      ad.addEventListener(
        "click",
        () => {
          showToast("📢 تبلیغ بسته شد... نه شوخی کردم، باز شد!")
          spawnAd()
          spawnPopup()
        },
        { signal },
      )
      document.body.appendChild(ad)
      s.ads.push(ad)
      if (s.ads.length > 5) {
        const old = s.ads.shift()
        if (old) old.remove()
      }
    }

    // ----------------------------------------------------------- fly stickers
    for (let i = 0; i < 13; i++) {
      const sticker = make("span", "chaos-sticker", pick(EMOJIS))
      sticker.style.left = rand(0, 88) + "vw"
      sticker.style.top = rand(8, 82) + "vh"
      sticker.style.animationDuration = rand(3.2, 7.5) + "s"
      sticker.style.animationDelay = "-" + rand(0, 6) + "s"
      document.body.appendChild(sticker)
    }

    // ------------------------------------------------------------- audio
    function initAudio() {
      if (s.audio) return s.audio
      const AC = window.AudioContext || window.webkitAudioContext
      if (!AC) return null
      const ctx = new AC()
      const master = ctx.createGain()
      master.gain.value = 0
      master.connect(ctx.destination)

      const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
      const data = noiseBuffer.getChannelData(0)
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
      const noise = ctx.createBufferSource()
      noise.buffer = noiseBuffer
      noise.loop = true
      const filter = ctx.createBiquadFilter()
      filter.type = "highpass"
      filter.frequency.value = 900
      const noiseGain = ctx.createGain()
      noiseGain.gain.value = 0.04
      noise.connect(filter)
      filter.connect(noiseGain)
      noiseGain.connect(master)
      noise.start()

      const audio = { ctx, master, noise }
      audio.blip = () => {
        if (!s.audioOn || ctx.state !== "running") return
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = pick(["sine", "square", "triangle", "sawtooth"])
        osc.frequency.setValueAtTime(rand(180, 1100), ctx.currentTime)
        osc.frequency.exponentialRampToValueAtTime(rand(60, 240), ctx.currentTime + 0.14)
        gain.gain.setValueAtTime(0.14, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16)
        osc.connect(gain)
        gain.connect(master)
        osc.start()
        osc.stop(ctx.currentTime + 0.17)
      }
      s.audio = audio
      return audio
    }

    function enableAudio() {
      if (!s || state !== s) return
      const a = initAudio()
      if (!a) return
      if (a.ctx.state === "suspended") {
        a.ctx.resume().catch(() => {})
      }
      a.master.gain.value = s.audioOn ? 0.45 : 0
      if (s.audioOn) {
        if (!a.blipTimer) a.blipTimer = every(a.blip, 220)
      } else if (a.blipTimer) {
        clearInterval(a.blipTimer)
        s.intervals.delete(a.blipTimer)
        a.blipTimer = null
      }
    }

    let audioBtn = null
    function toggleAudio() {
      const a = initAudio()
      if (!a) {
        showToast("🔇 مرورگر شما صدا را نمی‌پذیرد!")
        return
      }
      s.audioOn = !s.audioOn
      if (s.audioOn) {
        enableAudio()
        showToast("🔊 صدای نوشابه روشن شد! لطفاً با هدفون گوش ندهید!")
      } else {
        if (a.ctx.state === "suspended") a.ctx.resume().catch(() => {})
        a.master.gain.value = 0
        if (a.blipTimer) {
          clearInterval(a.blipTimer)
          s.intervals.delete(a.blipTimer)
          a.blipTimer = null
        }
        showToast("🔇 صدای نوشابه خاموش شد! (بقیه‌اش هست)")
      }
      if (audioBtn) audioBtn.textContent = s.audioOn ? "🔇 صدای نوشابه" : "🔊 صدای نوشابه"
    }

    // --------------------------------------------------------------- controls
    const controls = make("div", "chaos-controls")
    document.body.appendChild(controls)
    function addButton(label, handler) {
      const btn = make("button", "chaos-btn", label)
      btn.type = "button"
      btn.addEventListener(
        "click",
        (e) => {
          e.stopPropagation()
          handler()
        },
        { signal },
      )
      controls.appendChild(btn)
      const w = btn.offsetWidth || 120
      const h = btn.offsetHeight || 42
      const obj = {
        el: btn,
        x: rand(12, Math.max(12, innerWidth - w - 12)),
        y: rand(innerHeight * 0.52, Math.max(innerHeight * 0.52, innerHeight - h - 70)),
        w,
        h,
        vx: (Math.random() < 0.5 ? -1 : 1) * rand(28, 72),
        vy: (Math.random() < 0.5 ? -1 : 1) * rand(18, 52),
        hover: false,
      }
      btn.style.left = obj.x + "px"
      btn.style.top = obj.y + "px"
      btn.addEventListener("pointerenter", () => {
        obj.hover = true
      }, { signal })
      btn.addEventListener("pointerleave", () => {
        obj.hover = false
      }, { signal })
      s.buttons.push(obj)
      return btn
    }

    addButton("💥 تکان بده", () => {
      addBurst(innerWidth / 2, innerHeight / 2, 160, 1.5)
      spawnEmojiRain(18)
      fireFlash()
      shake(950)
      showToast(pick(TOASTS))
      if (s.audio && s.audioOn) s.audio.blip()
    })
    addButton("🌈 رنگ", () => {
      s.hue = randInt(0, 360)
      document.documentElement.style.setProperty("--chaos-hue", s.hue + "deg")
      document.body.style.setProperty("--chaos-hue", s.hue + "deg")
      spawnEmojiRain(10)
      showToast("🌈 رنگ‌ها قاطی شدند! انتخاب با شماست!")
    })
    addButton("🌀 گرداب", () => {
      s.vortex = !s.vortex
      showToast(s.vortex ? "🌀 گرداب روشن شد! مکنده است!" : "🌀 گرداب خاموش شد! (برای الان)")
      if (s.vortex) spawnEmojiRain(12)
    })
    addButton("☄️ باران", () => {
      spawnEmojiRain(45)
      showToast("☄️ باران موشک و پشمک آغاز شد!")
    })
    audioBtn = addButton(s.audioOn ? "🔇 صدای نوشابه" : "🔊 صدای نوشابه", toggleAudio)
    addButton("☢️ حالت آشوب", () => party())
    addButton("🪩 برقصیم", () => {
      spamHeadingsGlitch()
      spawnEmojiRain(20)
      shake(500)
      showToast("🪩 رقص رسمی آغاز شد!")
    })
    addButton("🚪 فرار", () => {
      showToast("🚪 فرار ممکن نیست! اینجا خانهٔ شماست!")
      spawnPopup()
      spawnEmojiRain(16)
    })

    // Voice is ON by default; browsers need a gesture before an AudioContext can sound.
    initAudio()
    enableAudio()
    const wakeAudio = () => {
      if (state === s) enableAudio()
    }
    window.addEventListener("pointerdown", wakeAudio, { signal, once: true })
    window.addEventListener("keydown", wakeAudio, { signal, once: true })

    // --------------------------------------------------------- existing banners
    document.querySelectorAll(".sediment-header, .sediment-header-2").forEach((header) => {
      const orbit = make("div", "chaos-orbit")
      const orbitEmojis = ["💥", "🫧", "🌀", "⚡", "🌈", "🧨"]
      orbitEmojis.forEach((emoji, i) => {
        const span = make("span", "", emoji)
        span.style.animationDelay = "-" + i * 0.45 + "s"
        orbit.appendChild(span)
      })
      header.appendChild(orbit)
      const content = header.querySelector(".sediment-content, .sediment-content-2")
      if (content) {
        const hint = make("span", "chaos-hint", "بزن بترکه! 💥")
        content.appendChild(hint)
      }
    })

    // ------------------------------------------------------------ party mode
    let partyTimer = 0
    function party() {
      document.body.classList.add("chaos-party")
      showToast("☢️ حالت آشوب فعال شد! از صفحه فرار کن!")
      spawnEmojiRain(55)
      spamHeadingsGlitch()
      for (let i = 0; i < 7; i++) {
        later(() => {
          if (!state) return
          shake(randInt(260, 520))
          fireFlash(150)
          spawnEmojiRain(randInt(10, 26))
          spamHeadingsGlitch()
          s.hue = randInt(0, 360)
          document.body.style.setProperty("--chaos-hue", s.hue + "deg")
          if (i % 2 === 0) spawnPopup()
        }, i * 360)
      }
      clearTimeout(partyTimer)
      partyTimer = setTimeout(() => {
        document.body.classList.remove("chaos-party")
      }, 7200)
      s.timeouts.add(partyTimer)
    }

    // -------------------------------------------------------- click interactions
    document.addEventListener(
      "pointerdown",
      (e) => {
        if (e.target.closest("#chaos-controls, .chaos-popup, .chaos-cookie, .chaos-chat")) return
        addBurst(e.clientX, e.clientY, 22, 1)
        if ((e.target.closest(".sediment-header, .sediment-header-2"))) {
          addBurst(e.clientX, e.clientY, 180, 1.7)
          spawnEmojiRain(26)
          fireFlash()
          shake(900)
          showToast(pick(TOASTS))
          spawnPopup()
          if (s.audio && s.audioOn) s.audio.blip()
        } else if (Math.random() < 0.32) {
          fireFlash(120)
          if (Math.random() < 0.5) spawnEmojiRain(8)
        }
      },
      { signal, passive: true },
    )

    // Hidden keyboard word: t y p e  "chaos"
    document.addEventListener(
      "keydown",
      (e) => {
        if (e.key.length === 1) s.keys = (s.keys + e.key.toLowerCase()).slice(-5)
        if (s.keys === "chaos") {
          s.keys = ""
          party()
        }
      },
      { signal },
    )

    // ------------------------------------------------------- random mayhem loop
    s.popupTimer = every(() => {
      if (s.popups.length < s.popupLimit) spawnPopup()
    }, 4800)
    s.chaosTimer = every(() => {
      const roll = Math.random()
      if (roll < 0.2) {
        spawnEmojiRain(randInt(8, 22))
      } else if (roll < 0.4) {
        shake(randInt(220, 500))
        fireFlash(130)
      } else if (roll < 0.58) {
        spamHeadingsGlitch()
      } else if (roll < 0.72) {
        s.hue = randInt(0, 360)
        document.body.style.setProperty("--chaos-hue", s.hue + "deg")
      } else if (roll < 0.86) {
        spawnPopup()
      } else {
        showToast(pick(TOASTS))
      }
    }, 3200)

    // Title flashing (restored in destroy)
    s.titleTimer = every(() => {
      document.title = pick([
        "💰💰 برنده شدی! کلیک کن! 💰💰",
        "⚠️ هشدار: این صفحه کاملاً واقعی است ⚠️",
        "🎁 دانلود رایگان ادامه مطلب! 🎁",
        "🚨 پاپ‌آپ جدید رسید! 🚨",
        s.originalTitle,
      ])
    }, 900)

    // Initial payload of garbage
    spawnPopup()
    spawnPopup()
    spawnAd()
    spawnAd()
    spawnAd()
    spawnEmojiRain(10)
    later(() => {
      if (state === s) {
        spawnPopup()
        showToast("🎉 خوش آمدید! صدا پیش‌فرض روشن است؛ یک‌جا کلیک کن!")
      }
    }, 900)
  }

  function destroy() {
    if (!state) return
    const s = state
    state = null
    s.ac.abort()
    cancelAnimationFrame(s.raf)
    s.intervals.forEach((id) => clearInterval(id))
    s.timeouts.forEach((id) => clearTimeout(id))
    s.intervals.clear()
    s.timeouts.clear()
    if (s.audio && s.audio.ctx) {
      try {
        s.audio.ctx.close()
      } catch (e) {}
    }
    document.querySelectorAll("[data-chaos]").forEach((el) => el.remove())
    document.body.classList.remove("chaos-page", "chaos-shaking", "chaos-party")
    document.body.style.removeProperty("--chaos-hue")
    document.documentElement.style.removeProperty("--chaos-hue")
    const center = document.querySelector(".center")
    if (center) {
      center.style.removeProperty("--chaos-tilt-x")
      center.style.removeProperty("--chaos-tilt-y")
    }
    document.title = s.originalTitle
  }

  document.addEventListener("nav", check)
  document.addEventListener("prenav", destroy)
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", check, { once: true })
  } else {
    check()
  }
})()
