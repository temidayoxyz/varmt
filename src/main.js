import './style.css'

/* ── Varmt — shared header, footer, interactions ── */

const NAV_ITEMS = [
  { key: 'home', label: 'The house', href: 'index.html' },
  { key: 'rituals', label: 'Rituals', href: 'rituals.html' },
  { key: 'visit', label: 'Visit', href: 'visit.html' },
  { key: 'contact', label: 'Contact', href: 'contact.html' },
]

export function renderHeader(activeKey) {
  const host = document.getElementById('site-header')
  if (!host) return
  const list = NAV_ITEMS
    .map(
      (item) =>
        `<li><a href="/varmt/${item.href}" class="${item.key === activeKey ? 'active' : ''}" ${item.key === activeKey ? 'aria-current="page"' : ''}>${item.label}</a></li>`
    )
    .join('')

  host.innerHTML = `
    <div class="header-inner">
      <a class="brand" href="/varmt/index.html" aria-label="Varmt — home">
        <span class="brand-mark">V</span>
        <span class="brand-name">Varmt<sup>Helsinki</sup></span>
      </a>
      <nav class="nav" aria-label="Main navigation">
        <ul class="nav-list" id="navList">
          ${list}
          <li class="nav-cta"><a class="btn btn-ember" href="/varmt/visit.html">Plan a visit</a></li>
        </ul>
        <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="navList" aria-label="Toggle menu">
          <span class="bar"></span><span class="bar"></span><span class="bar"></span>
        </button>
      </nav>
    </div>
  `

  const btn = host.querySelector('#menuBtn')
  const listEl = host.querySelector('#navList')
  const body = document.body

  const close = () => {
    listEl.classList.remove('open')
    btn.classList.remove('open')
    btn.setAttribute('aria-expanded', 'false')
    body.style.overflow = ''
  }

  btn.addEventListener('click', () => {
    const open = listEl.classList.toggle('open')
    btn.classList.toggle('open', open)
    btn.setAttribute('aria-expanded', String(open))
    body.style.overflow = open ? 'hidden' : ''
  })

  listEl.querySelectorAll('a').forEach((a) => a.addEventListener('click', close))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && listEl.classList.contains('open')) close()
  })

  const onScroll = () => host.classList.toggle('scrolled', window.scrollY > 30)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
}

export function renderFooter() {
  const host = document.getElementById('site-footer')
  if (!host) return
  host.innerHTML = `
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="brand" href="/varmt/index.html" aria-label="Varmt — home">
            <span class="brand-mark">V</span>
            <span class="brand-name">Varmt<sup>Helsinki</sup></span>
          </a>
          <p class="footer-tag">The sauna house at the end of the pier. The fire never goes out.</p>
        </div>
        <div class="footer-cols">
          <div class="footer-col">
            <h4>The house</h4>
            <ul>
              <li><a href="/varmt/index.html">Home</a></li>
              <li><a href="/varmt/rituals.html">The rituals</a></li>
              <li><a href="/varmt/visit.html">Visit &amp; prices</a></li>
              <li><a href="/varmt/contact.html">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Find us</h4>
            <ul>
              <li><a href="/varmt/visit.html">Meripuistotie 8, Helsinki</a></li>
              <li><a href="mailto:moi@varmt.fi">moi@varmt.fi</a></li>
              <li><a href="tel:+358504122860">+358 50 412 2860</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Hours</h4>
            <ul>
              <li><span style="color:var(--cream-dim)">Daily 06:00 — 03:00</span></li>
              <li><span style="color:var(--cream-dim)">Entry €16 · concession €11</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Varmt saunaseura. All rights reserved.</span>
        <span class="steam-dot">86° löyly · 3° Baltic — the cycle continues</span>
      </div>
    </div>
  `
}

export function initReveal() {
  const els = document.querySelectorAll('.reveal')
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          io.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12 }
  )
  els.forEach((el) => io.observe(el))
}

export function initForm() {
  const form = document.getElementById('contactForm')
  if (!form) return
  const status = form.querySelector('.form-status')
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = form.querySelector('#name').value.trim()
    const email = form.querySelector('#email').value.trim()
    const message = form.querySelector('#message').value.trim()
    if (!name || !email || !message) {
      status.textContent = 'Please fill in every field — the keeper reads everything.'
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'That email doesn\u2019t look quite right — check it once more.'
      return
    }
    status.textContent = `Kiitos, ${name}. Your note is on the stove — expect a reply within a day.`
    form.reset()
  })
}

export function initCta() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'))
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      }
    })
  })
}
