import './style.css'
import { findAuthor } from './authors.js'
import { pupSwap } from './pup.js'

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[c])
}

const slug = new URLSearchParams(location.search).get('id')
const author = slug ? findAuthor(slug) : null
const app = document.querySelector('#app')

function renderMissing() {
  document.title = "Icy's 书盘"
  app.innerHTML = `
    <div class="grain" aria-hidden="true"></div>
    ${pupSwap('pup-home-left')}
    <main class="author-desk">
      <header class="topbar">
        <p class="brand-inline"><span>Icy's</span> 书盘</p>
        <a class="back" href="./">回到转盘</a>
      </header>
      <section class="notebook missing">
        <p class="kicker">这本书还没写</p>
        <h2>没有找到这位作者</h2>
        <p class="hint">从转盘再抽一次，点名字进来翻书。</p>
      </section>
    </main>
  `
}

if (!author) {
  renderMissing()
} else {
  document.title = `Icy's 书盘 · ${author.name}`
  let page = 0
  let turning = false

  app.innerHTML = `
    <div class="grain" aria-hidden="true"></div>
    ${pupSwap('pup-book-left')}
    ${pupSwap('pup-book-right')}
    <main class="author-desk">
      <header class="topbar">
        <p class="brand-inline"><span>Icy's</span> 书盘</p>
        <a class="back" href="./">← 回到转盘</a>
      </header>
      <p class="book-caption">${escapeHtml(author.field)} · 点书页或用左右翻页</p>
      <div class="book-stage">
        <button class="page-nav prev" id="prev" type="button" aria-label="上一页">‹</button>
        <div class="book" id="book">
          <article class="leaf left" id="left"></article>
          <div class="gutter" aria-hidden="true"></div>
          <article class="leaf right" id="right"></article>
        </div>
        <button class="page-nav next" id="next" type="button" aria-label="下一页">›</button>
      </div>
    </main>
  `

  const left = document.querySelector('#left')
  const right = document.querySelector('#right')
  const prev = document.querySelector('#prev')
  const next = document.querySelector('#next')

  function paint() {
    const work = author.books[page]
    left.innerHTML = `
      <p class="kicker">作者</p>
      <h1>${escapeHtml(author.name)}</h1>
      <p class="facts">${escapeHtml(author.country)} · ${escapeHtml(author.years)} · ${escapeHtml(author.field)}</p>
      <p class="author-blurb">${escapeHtml(author.bio)}</p>
      <p class="page-no">${page + 1} / ${author.books.length}</p>
      <ol class="toc">
        ${author.books
          .map(
            (book, i) => `
              <li class="${i === page ? 'is-on' : ''}">
                <button type="button" data-page="${i}">${escapeHtml(book.title)}</button>
              </li>
            `,
          )
          .join('')}
      </ol>
    `
    right.innerHTML = `
      <p class="kicker">代表作</p>
      <h2>${escapeHtml(work.title)}</h2>
      <p class="facts">${escapeHtml(author.name)} · ${escapeHtml(author.country)} · ${escapeHtml(author.years)}</p>
      <blockquote>「${escapeHtml(work.quote)}」</blockquote>
      <p class="work-note">${escapeHtml(work.note)}</p>
      <p class="author-blurb">${escapeHtml(author.bio)}</p>
      <p class="page-corner" aria-hidden="true">翻</p>
    `
    prev.disabled = page === 0
    next.disabled = page === author.books.length - 1
  }

  function turnTo(target) {
    if (turning || target === page || target < 0 || target >= author.books.length) return
    turning = true
    const forward = target > page
    right.classList.remove('turn-next', 'turn-prev')
    void right.offsetWidth
    right.classList.add(forward ? 'turn-next' : 'turn-prev')
    window.setTimeout(() => {
      page = target
      paint()
    }, 280)
    window.setTimeout(() => {
      right.classList.remove('turn-next', 'turn-prev')
      turning = false
    }, 620)
  }

  prev.addEventListener('click', () => turnTo(page - 1))
  next.addEventListener('click', () => turnTo(page + 1))
  right.addEventListener('click', () => turnTo(page + 1))
  left.addEventListener('click', (event) => {
    const item = event.target.closest('[data-page]')
    if (!item) return
    turnTo(Number(item.dataset.page))
  })
  window.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') turnTo(page + 1)
    if (event.key === 'ArrowLeft') turnTo(page - 1)
  })

  paint()
}
