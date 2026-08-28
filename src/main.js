import './style.css'
import { authors, bookCount } from './authors.js'

const SLICE = 360 / authors.length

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
  const cx = 400
  const cy = 400
  const slices = authors
    .map((author, i) => {
      const start = i * SLICE
      const end = (i + 1) * SLICE
      const mid = start + SLICE / 2
      const pos = polar(cx, cy, 268, mid)
      const rotate = mid > 90 && mid < 270 ? mid + 180 : mid
      const size = author.short.length > 3 ? 18 : 21
      return `
        <path d="${ringSlice(cx, cy, 118, 378, start, end)}" fill="${author.color}" />
        <text
          x="${pos.x.toFixed(2)}"
          y="${pos.y.toFixed(2)}"
          fill="${author.ink}"
          font-size="${size}"
          font-weight="600"
          text-anchor="middle"
          dominant-baseline="middle"
          transform="rotate(${rotate.toFixed(2)} ${pos.x.toFixed(2)} ${pos.y.toFixed(2)})"
        >${escapeHtml(author.short)}</text>
      `
    })
    .join('')

  return `
    <svg class="wheel-svg" viewBox="0 0 800 800" role="img" aria-label="Icy's 书盘">
      <circle cx="400" cy="400" r="396" fill="#1a120c" />
      <g>${slices}</g>
      <circle cx="400" cy="400" r="379" fill="none" stroke="rgba(232, 196, 132, 0.55)" stroke-width="4" />
      <circle cx="400" cy="400" r="118" fill="#140f0c" />
      <circle cx="400" cy="400" r="118" fill="none" stroke="rgba(232, 196, 132, 0.7)" stroke-width="3" />
    </svg>
  `
}

function emptyCard() {
  return `
    <p class="kicker">今日作者</p>
    <h2 class="placeholder-title">还没有抽出今天的作者</h2>
    <p class="hint">一百多本书挤在一格转盘上会看不清，所以先抽作者。停下之后，点开他的代表作，再读一句名言。</p>
  `
}

document.querySelector('#app').innerHTML = `
  <div class="grain" aria-hidden="true"></div>
  <main class="studio">
    <header class="topbar">
      <p class="brand-inline"><span>Icy's</span> 书盘</p>
      <p class="today">${authors.length} 位作者 · ${bookCount} 本书</p>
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
        <p class="wheel-caption" id="status">点大转盘，先抽出一位作者</p>
      </section>
      <section class="result" id="card">${emptyCard()}</section>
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
let currentAuthor = null
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function rotationFor(index) {
  const theta = index * SLICE + SLICE / 2
  return ((-theta) % 360 + 360) % 360
}

function renderAuthor(author, selectedIndex = null) {
  const works = author.books
    .map((book, i) => {
      const on = i === selectedIndex ? ' is-on' : ''
      return `<li><button class="work${on}" type="button" data-index="${i}">${escapeHtml(book.title)}</button></li>`
    })
    .join('')

  const picked = selectedIndex == null ? '' : `
    <div class="quote-box">
      <p class="genre">${escapeHtml(author.books[selectedIndex].title)}</p>
      <blockquote>「${escapeHtml(author.books[selectedIndex].quote)}」</blockquote>
    </div>
  `

  card.dataset.state = 'ready'
  card.style.setProperty('--spine', author.color)
  card.innerHTML = `
    <p class="kicker">今日作者</p>
    <p class="genre">${escapeHtml(author.field)}</p>
    <h2>
      <button class="author-name" type="button" id="author-open">${escapeHtml(author.name)}</button>
    </h2>
    <p class="author">点作者名字，或点下面任何一本代表作</p>
    <ul class="works" id="works">${works}</ul>
    ${picked}
    <p class="hint">${selectedIndex == null ? '先选一本，名言会出现在这里。' : '还可以再点别的代表作。'}</p>
  `
}

function showAuthor(author) {
  currentAuthor = author
  renderAuthor(author)
  statusLine.textContent = `抽到了 ${author.name}。点开代表作。`
}

function spin() {
  if (spinning) return
  spinning = true
  hub.disabled = true
  currentAuthor = null
  statusLine.textContent = '转起来了……'

  const index = Math.floor(Math.random() * authors.length)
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
    showAuthor(authors[index])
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

card.addEventListener('click', (event) => {
  if (!currentAuthor) return
  const authorBtn = event.target.closest('#author-open')
  const workBtn = event.target.closest('.work')
  if (authorBtn) {
    const already = card.querySelector('.work.is-on')
    if (already) {
      renderAuthor(currentAuthor)
      statusLine.textContent = `这是 ${currentAuthor.name} 的代表作。点一本看看。`
      return
    }
    const pick = Math.floor(Math.random() * currentAuthor.books.length)
    renderAuthor(currentAuthor, pick)
    statusLine.textContent = `从 ${currentAuthor.name} 的书架里抽出一本。`
    return
  }
  if (!workBtn) return
  renderAuthor(currentAuthor, Number(workBtn.dataset.index))
  statusLine.textContent = `正在读 ${currentAuthor.name}。`
})
