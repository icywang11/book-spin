/** Hand-ink oval portraits for the home-page marquee. */

const LOOK = {
  刘亮程: { hair: 'crop', extra: 'none', coat: 'robe' },
  黑塞: { hair: 'recede', extra: 'round-glasses', coat: 'collar' },
  尼采: { hair: 'wild', extra: 'stache', coat: 'collar' },
  李明博: { hair: 'side', extra: 'rect-glasses', coat: 'suit' },
  斯密: { hair: 'wig', extra: 'none', coat: 'stock' },
  马基雅: { hair: 'cap', extra: 'beard-short', coat: 'renaissance' },
  霍金: { hair: 'recede', extra: 'rect-glasses', coat: 'knit' },
  曹天元: { hair: 'crop', extra: 'round-glasses', coat: 'knit' },
  黄仁宇: { hair: 'side', extra: 'round-glasses', coat: 'suit' },
  赫拉利: { hair: 'bald', extra: 'round-glasses', coat: 'knit' },
  戴蒙德: { hair: 'recede', extra: 'beard', coat: 'collar' },
  荒川弘: { hair: 'bob', extra: 'none', coat: 'knit' },
  鲁迅: { hair: 'crop', extra: 'stache-luxun', coat: 'changshan' },
  余华: { hair: 'crop', extra: 'rect-glasses', coat: 'collar' },
  庄子: { hair: 'topknot', extra: 'beard-long', coat: 'robe' },
  费曼: { hair: 'wild', extra: 'none', coat: 'collar' },
  萨根: { hair: 'side', extra: 'none', coat: 'turtle' },
  司马迁: { hair: 'guan', extra: 'beard-long', coat: 'robe' },
  手冢: { hair: 'crop', extra: 'round-glasses', coat: 'knit' },
  村上: { hair: 'silver', extra: 'none', coat: 'knit' },
  加缪: { hair: 'side', extra: 'none', coat: 'coat' },
  凯恩斯: { hair: 'recede', extra: 'stache', coat: 'suit' },
  房龙: { hair: 'round', extra: 'round-glasses', coat: 'collar' },
  柏拉图: { hair: 'bald', extra: 'beard-plato', coat: 'toga' },
  刘慈欣: { hair: 'crop', extra: 'rect-glasses', coat: 'knit' },
  钱钟书: { hair: 'recede', extra: 'round-glasses', coat: 'changshan' },
}

function hairPaths(kind) {
  if (kind === 'bob') {
    return `<path d="M18 38 q6-22 22-22 q16 0 22 22 v18 q-10-14-22-14 t-22 14z" fill="#3a2216"/>`
  }
  if (kind === 'wild') {
    return `<path d="M16 40 q2-18 12-24 q8-4 14 2 q6-10 16-6 q10 2 14 16 q4 8 2 18 h-8 q-6-16-18-16 t-18 12z" fill="#2a1810"/>`
  }
  if (kind === 'recede') {
    return `<path d="M20 36 q8-10 20-8 q12-2 20 8 v8 q-12-10-20-8 t-20 10z" fill="#3a2216"/>`
  }
  if (kind === 'bald') {
    return `<path d="M24 34 q16-8 32 0" fill="none" stroke="#5a3824" stroke-width="1.4"/>`
  }
  if (kind === 'wig') {
    return `<path d="M17 32 q6-16 23-16 q17 0 23 16 v22 q-8-18-23-16 t-23 18z" fill="#e8dcc8" stroke="#5a3824" stroke-width="1.4"/>`
  }
  if (kind === 'cap') {
    return `<path d="M20 34 q20-18 40 0 l-4 8 q-16-10-32 0z" fill="#6b3e28"/><ellipse cx="40" cy="34" rx="22" ry="6" fill="#4a2c1e"/>`
  }
  if (kind === 'topknot') {
    return `<ellipse cx="40" cy="16" rx="7" ry="8" fill="#2a1810"/><path d="M22 36 q18-20 36 0 v10 q-12-14-18-12 t-18 14z" fill="#2a1810"/>`
  }
  if (kind === 'guan') {
    return `<rect x="32" y="10" width="16" height="10" rx="2" fill="#5c331f"/><path d="M20 34 q20-16 40 0 v8 q-14-12-20-10 t-20 12z" fill="#2a1810"/>`
  }
  if (kind === 'silver') {
    return `<path d="M18 38 q8-20 22-20 q14 0 22 20 v10 q-10-14-22-12 t-22 14z" fill="#c4b49a"/>`
  }
  if (kind === 'round') {
    return `<path d="M17 40 q6-22 23-22 q17 0 23 22 v6 q-12-16-23-14 t-23 16z" fill="#4a2c1e"/>`
  }
  if (kind === 'side') {
    return `<path d="M18 36 q10-18 22-18 q14 2 22 18 v10 q-8-12-22-10 t-22 12z" fill="#3a2216"/>`
  }
  return `<path d="M19 36 q10-16 21-16 q12 0 21 16 v12 q-10-12-21-10 t-21 12z" fill="#3a2216"/>`
}

function extraPaths(kind) {
  if (kind === 'round-glasses') {
    return `
      <circle cx="32" cy="48" r="7" fill="none" stroke="#2a1810" stroke-width="1.6"/>
      <circle cx="48" cy="48" r="7" fill="none" stroke="#2a1810" stroke-width="1.6"/>
      <path d="M39 48 h2" stroke="#2a1810" stroke-width="1.4"/>`
  }
  if (kind === 'rect-glasses') {
    return `
      <rect x="25" y="43" width="13" height="10" rx="1.5" fill="none" stroke="#2a1810" stroke-width="1.5"/>
      <rect x="42" y="43" width="13" height="10" rx="1.5" fill="none" stroke="#2a1810" stroke-width="1.5"/>
      <path d="M38 48 h4" stroke="#2a1810" stroke-width="1.3"/>`
  }
  if (kind === 'stache' || kind === 'stache-luxun') {
    const y = kind === 'stache-luxun' ? 61 : 60
    return `<path d="M30 ${y} q10-6 20 0 q-8 4-10 3 t-10-3" fill="#2a1810"/>`
  }
  if (kind === 'beard' || kind === 'beard-short') {
    return `<path d="M30 62 q10 10 20 0 q-4 12-10 14 t-10-14" fill="#3a2216"/>`
  }
  if (kind === 'beard-long' || kind === 'beard-plato') {
    return `<path d="M28 60 q12 18 24 0 v10 q-8 16-12 18 t-12-16z" fill="#3a2216"/>`
  }
  return ''
}

function coatPaths(kind) {
  if (kind === 'robe' || kind === 'toga') {
    return `<path d="M16 78 q24 14 48 0 v22 h-48z" fill="#6b3e28"/><path d="M40 78 v22" stroke="#d4b483" stroke-width="1.2"/>`
  }
  if (kind === 'suit' || kind === 'stock') {
    return `<path d="M18 78 q22 10 44 0 l4 22 h-52z" fill="#3a2218"/><path d="M40 78 l-6 22 m6-22 l6 22" stroke="#d4b483" stroke-width="1.1"/>`
  }
  if (kind === 'turtle' || kind === 'knit') {
    return `<path d="M20 80 q20 8 40 0 v20 h-40z" fill="#4a2c1e"/>`
  }
  if (kind === 'changshan') {
    return `<path d="M17 78 q23 12 46 0 v22 h-46z" fill="#5c331f"/><circle cx="40" cy="90" r="1.4" fill="#d4b483"/>`
  }
  if (kind === 'renaissance' || kind === 'coat') {
    return `<path d="M15 76 q25 14 50 0 v24 h-50z" fill="#4a2418"/>`
  }
  return `<path d="M18 78 q22 10 44 0 v22 h-44z" fill="#5c331f"/>`
}

export function portraitSvg(author, uid = '0') {
  const look = LOOK[author.short] || { hair: 'crop', extra: 'none', coat: 'collar' }
  const skin = '#e6c8a4'
  const label = author.short.length > 3 ? author.short.slice(0, 2) : author.short
  const clip = `ov-${author.slug}-${uid}`
  return `
    <svg viewBox="0 0 80 96" aria-hidden="true">
      <defs>
        <clipPath id="${clip}">
          <ellipse cx="40" cy="46" rx="28" ry="34"/>
        </clipPath>
      </defs>
      <ellipse cx="40" cy="46" rx="30" ry="36" fill="#6b3e28"/>
      <ellipse cx="40" cy="46" rx="28" ry="34" fill="#f3e6cf"/>
      <g clip-path="url(#${clip})">
        <ellipse cx="40" cy="50" rx="28" ry="34" fill="${skin}"/>
        ${coatPaths(look.coat)}
        <ellipse cx="40" cy="48" rx="16" ry="19" fill="${skin}" stroke="#5a3824" stroke-width="1.2"/>
        ${hairPaths(look.hair)}
        <circle cx="33" cy="48" r="1.7" fill="#2a1810"/>
        <circle cx="47" cy="48" r="1.7" fill="#2a1810"/>
        ${extraPaths(look.extra)}
        <path d="M36 56 q4 3 8 0" fill="none" stroke="#7a4a32" stroke-width="1.2" stroke-linecap="round"/>
      </g>
      <ellipse cx="40" cy="46" rx="28" ry="34" fill="none" stroke="#d4b483" stroke-width="1.6"/>
      <text x="40" y="90" text-anchor="middle" fill="#f3e6cf" font-size="9" font-family="Klee One, serif">${label}</text>
    </svg>
  `
}

function chipRow(authors, key) {
  const make = (copy) =>
    authors
      .map(
        (author, i) => `
        <a class="portrait-chip" href="./author.html?id=${encodeURIComponent(author.slug)}" title="${author.name}">
          ${portraitSvg(author, `${key}${copy}${i}`)}
        </a>
      `,
      )
      .join('')
  return `<div class="marquee-row">${make('l')}${make('r')}</div>`
}

export function portraitBanner(authors) {
  return `
    <aside class="portrait-rail" aria-label="作者头像">
      <p class="banner-kicker">书盘里的人</p>
      <div class="marquee">${chipRow(authors, 'a')}</div>
      <div class="marquee marquee-rev">${chipRow(authors, 'b')}</div>
    </aside>
  `
}
