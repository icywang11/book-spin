import './style.css'
import { authors, bookCount } from './authors.js'
import { pupSwap } from './pup.js'
import { portraitBanner } from './portraits.js'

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
      const pos = polar(cx, cy, 292, mid)
      const rotate = mid > 90 && mid < 270 ? mid + 180 : mid
      const size = author.short.length > 3 ? 17 : 20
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
      <circle cx="400" cy="400" r="396" fill="#24150f" />
      <g>${slices}</g>
      <circle cx="400" cy="400" r="379" fill="none" stroke="rgba(212, 180, 131, 0.45)" stroke-width="5" />
      <circle cx="400" cy="400" r="118" fill="#3a2218" />
      <circle cx="400" cy="400" r="118" fill="none" stroke="rgba(212, 180, 131, 0.35)" stroke-width="3" />
    </svg>
  `
}

function emptyCard() {
  return `
    <div class="holes" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
    <span class="corner-seal" aria-hidden="true">今日</span>
    <p class="kicker">今日の一文</p>
    <h2 class="placeholder-title">还没有抽出今天的作者</h2>
    <p class="hint">转盘停下后，会直接写下他的一句名言。点作者的名字，去翻他的书。</p>
  `
}

function quoteCard(author, book) {
  return `
    <div class="holes" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
    <span class="corner-seal" aria-hidden="true">今日</span>
    <p class="kicker">今日の一文</p>
    <p class="genre">${escapeHtml(author.field)} · ${escapeHtml(author.country)} · ${escapeHtml(author.years)}</p>
    <h2>
      <a class="author-name" href="./author.html?id=${encodeURIComponent(author.slug)}">${escapeHtml(author.name)}</a>
    </h2>
    <p class="meta">${escapeHtml(book.title)} · 点名字，翻开他的书</p>
    <blockquote>「${escapeHtml(book.quote)}」</blockquote>
    <p class="hint">再转一次，会换一位作者，名言也会换一句。</p>
  `
}

document.querySelector('#app').innerHTML = `
  <div class="grain" aria-hidden="true"></div>
  ${pupSwap('pup-home-left')}
  ${pupSwap('pup-home-right')}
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
        <p class="wheel-caption" id="status">点大转盘，抽出一位作者和一句名言</p>
      </section>
      <div class="side-col">
        <section class="notebook" id="card">${emptyCard()}</section>
        ${portraitBanner(authors)}
      </div>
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

function showAuthor(author) {
  const book = author.books[Math.floor(Math.random() * author.books.length)]
  card.innerHTML = quoteCard(author, book)
  statusLine.textContent = `抽到了 ${author.name}。点名字翻开他的书。`
}

function spin() {
  if (spinning) return
  spinning = true
  hub.disabled = true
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
