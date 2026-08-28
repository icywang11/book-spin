import './style.css'
import { findAuthor } from './authors.js'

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

function renderMissing() {
  document.title = "Icy's 书盘"
  return `
    <div class="grain" aria-hidden="true"></div>
    <main class="author-desk">
      <header class="topbar">
        <p class="brand-inline"><span>Icy's</span> 书盘</p>
        <a class="back" href="./">回到转盘</a>
      </header>
      <section class="notebook missing">
        <p class="kicker">手帐还是空白</p>
        <h2>没有找到这位作者</h2>
        <p class="hint">从转盘再抽一次，点名字进来。</p>
      </section>
    </main>
  `
}

function renderAuthor(person) {
  document.title = `Icy's 书盘 · ${person.name}`
  const entries = person.books
    .map(
      (book) => `
        <article class="entry">
          <h2><span class="tape-title">${escapeHtml(book.title)}</span></h2>
          <blockquote>「${escapeHtml(book.quote)}」</blockquote>
        </article>
      `,
    )
    .join('')

  return `
    <div class="grain" aria-hidden="true"></div>
    <main class="author-desk">
      <header class="topbar">
        <p class="brand-inline"><span>Icy's</span> 书盘</p>
        <a class="back" href="./">← 回到转盘</a>
      </header>
      <section class="author-hero">
        <div>
          <p class="kicker">代表作</p>
          <h1>${escapeHtml(person.name)}</h1>
          <p class="meta">${escapeHtml(person.field)} · ${person.books.length} 本</p>
        </div>
        <p class="seal" aria-hidden="true">${escapeHtml(person.field)}</p>
      </section>
      <section class="entries">${entries}</section>
    </main>
  `
}

document.querySelector('#app').innerHTML = author ? renderAuthor(author) : renderMissing()
