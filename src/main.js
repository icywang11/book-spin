import './style.css'
import { books } from './books.js'

const SLICE = 360 / books.length

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[c])
}

function polar(cx, cy, r, angleDeg) {
  const a = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }
}

function ringSlice(cx, cy, r0, r1, start, end) {
  const p1 = polar(cx, cy, r1, start)
  const p2 = polar(cx, cy, r1, end)
  const p3 = polar(cx, cy, r0, end)
  const p4 = polar(cx, cy, r0, start)
  const large = end - start > 180 ? 1 : 0
  return `M ${p1.x} ${p1.y} A ${r1} ${r1} 0 ${large} 1 ${p2.x} ${p2.y} L ${p3.x} ${p3.y} A ${r0} ${r0} 0 ${large} 0 ${p4.x} ${p4.y} Z`
}

function buildWheel() {
  const cx = 250
  const cy = 250
  const slices = books
    .map((book, i) => {
      const start = i * SLICE
      const end = (i + 1) * SLICE
      const mid = start + SLICE / 2
      const pos = polar(cx, cy, 152, mid)
      const rotate = mid > 90 && mid < 270 ? mid + 180 : mid
      const size = book.short.length > 5 ? 12.5 : 14.5
      return `
        <path d="${ringSlice(cx, cy, 78, 236, start, end)}" fill="${book.color}" />
        <text
          x="${pos.x.toFixed(2)}"
          y="${pos.y.toFixed(2)}"
          fill="${book.ink}"
          font-size="${size}"
          font-weight="600"
          text-anchor="middle"
          dominant-baseline="middle"
          transform="rotate(${rotate.toFixed(2)} ${pos.x.toFixed(2)} ${pos.y.toFixed(2)})"
        >${escapeHtml(book.short)}</text>
      `
    })
    .join('')

  return `
    <svg class="wheel-svg" viewBox="0 0 500 500" role="img" aria-label="Icy's 书盘">
      <circle cx="250" cy="250" r="248" fill="#1a120c" />
      <g>${slices}</g>
      <circle cx="250" cy="250" r="237" fill="none" stroke="rgba(232, 196, 132, 0.55)" stroke-width="3" />
      <circle cx="250" cy="250" r="78" fill="#140f0c" />
      <circle cx="250" cy="250" r="78" fill="none" stroke="rgba(232, 196, 132, 0.7)" stroke-width="2" />
    </svg>
  `
}

document.querySelector('#app').innerHTML = `
  <div class="grain" aria-hidden="true"></div>
  <main class="studio">
    <header class="topbar">
      <p class="brand-inline"><span>Icy's</span> 书盘</p>
      <p class="today">点一下，抽出今天该读的书</p>
    </header>
    <div class="layout">
      <section class="wheel-panel">
        <div class="wheel-stage" id="stage">
          <div class="pointer" aria-hidden="true">
            <svg viewBox="0 0 36 48"><path d="M18 2 L34 44 L18 34 L2 44 Z" /></svg>
          </div>
          <div class="glow" aria-hidden="true"></div>
          <div class="wheel-rotator" id="rotator">${buildWheel()}</div>
          <button class="hub" id="hub" type="button" aria-label="转动 Icy's 书盘">
            <span class="hub-en">Icy's</span>
            <span class="hub-cn">转</span>
          </button>
        </div>
        <p class="wheel-caption" id="status">点转盘或中间的「转」</p>
      </section>
      <section class="result" id="card">
        <p class="kicker">今日荐读</p>
        <h2 class="placeholder-title">还没有抽出今天的书</h2>
        <p class="hint">指针停下的那一本，就是今天该翻开的。下面会出现书名、作者，和一句书里的名言。</p>
      </section>
    </div>
  </main>
`

const rotator = document.querySelector('#rotator')
const hub = document.querySelector('#hub')
const stage = document.querySelector('#stage')
const card = document.querySelector('#card')
const statusLine = document.querySelector('#status')

let spinning = false
let currentRotation = 0
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function rotationFor(index) {
  const theta = index * SLICE + SLICE / 2
  return ((-theta) % 360 + 360) % 360
}

function showBook(book) {
  card.dataset.state = 'ready'
  card.style.setProperty('--spine', book.color)
  card.innerHTML = `
    <p class="kicker">今日荐读</p>
    <p class="genre">${escapeHtml(book.genre)}</p>
    <h2>${escapeHtml(book.title)}</h2>
    <p class="author">${escapeHtml(book.author)}</p>
    <blockquote>「${escapeHtml(book.quote)}」</blockquote>
    <p class="hint">今晚不必读完。读到这一句，就可以把书签停在那里。</p>
  `
  statusLine.textContent = '再转一次，换一本看看。'
}

function spin() {
  if (spinning) return
  spinning = true
  hub.disabled = true
  statusLine.textContent = '转起来了……'

  const index = Math.floor(Math.random() * books.length)
  const targetMod = rotationFor(index)
  const curMod = ((currentRotation % 360) + 360) % 360
  let delta = targetMod - curMod
  if (delta <= 0) delta += 360
  currentRotation += delta + 360 * 6

  let done = false
  const finish = () => {
    if (done) return
    done = true
    spinning = false
    hub.disabled = false
    rotator.classList.remove('is-spinning')
    showBook(books[index])
  }

  rotator.classList.toggle('is-spinning', !reduceMotion)
  rotator.style.transform = `rotate(${currentRotation}deg)`

  if (reduceMotion) {
    finish()
    return
  }

  rotator.addEventListener(
    'transitionend',
    (event) => {
      if (event.propertyName === 'transform') finish()
    },
    { once: true },
  )
  window.setTimeout(finish, 4800)
}

stage.addEventListener('click', spin)
hub.addEventListener('click', (event) => {
  event.stopPropagation()
  spin()
})
