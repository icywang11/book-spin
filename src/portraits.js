/** Hand-ink oval portraits for the home-page marquee. */

const LOOK = {
  刘亮程: { hair: 'crop', extra: 'none', coat: '#6b3e28' },
  黑塞: { hair: 'recede', extra: 'round-glasses', coat: '#3a2218' },
  尼采: { hair: 'wild', extra: 'stache', coat: '#2e1a12' },
  李明博: { hair: 'side', extra: 'rect-glasses', coat: '#24150f' },
  斯密: { hair: 'wig', extra: 'none', coat: '#5c331f' },
  马基雅: { hair: 'cap', extra: 'beard-short', coat: '#4a2418' },
  霍金: { hair: 'recede', extra: 'rect-glasses', coat: '#3a2218' },
  曹天元: { hair: 'crop', extra: 'round-glasses', coat: '#4a2c1e' },
  黄仁宇: { hair: 'side', extra: 'round-glasses', coat: '#2e1a12' },
  赫拉利: { hair: 'bald', extra: 'round-glasses', coat: '#3a2218' },
  戴蒙德: { hair: 'recede', extra: 'beard', coat: '#4a2c1e' },
  荒川弘: { hair: 'bob', extra: 'none', coat: '#6b3e28' },
  鲁迅: { hair: 'crop', extra: 'stache-luxun', coat: '#3a2218' },
  余华: { hair: 'crop', extra: 'rect-glasses', coat: '#4a2c1e' },
  庄子: { hair: 'topknot', extra: 'beard-long', coat: '#5c331f' },
  费曼: { hair: 'wild', extra: 'none', coat: '#3a2218' },
  萨根: { hair: 'side', extra: 'none', coat: '#2e1a12' },
  司马迁: { hair: 'guan', extra: 'beard-long', coat: '#6b3e28' },
  手冢: { hair: 'crop', extra: 'round-glasses', coat: '#4a2c1e' },
  村上: { hair: 'silver', extra: 'none', coat: '#3a2218' },
  加缪: { hair: 'side', extra: 'none', coat: '#24150f' },
  凯恩斯: { hair: 'recede', extra: 'stache', coat: '#2e1a12' },
  房龙: { hair: 'round', extra: 'round-glasses', coat: '#5c331f' },
  柏拉图: { hair: 'bald', extra: 'beard-plato', coat: '#6b3e28' },
  刘慈欣: { hair: 'crop', extra: 'rect-glasses', coat: '#3a2218' },
  钱钟书: { hair: 'recede', extra: 'round-glasses', coat: '#4a2c1e' },
}

function hair(kind) {
  if (kind === 'bob') {
    return `<path d="M21 34 c2-16 8-22 19-22 s17 6 19 22 v14 c-6-12-12-14-19-14s-13 2-19 14z" fill="#3a2216"/>`
  }
  if (kind === 'wild') {
    return `<path d="M20 38 c0-18 6-26 12-26 4 0 6 4 8 2 3-6 8-8 12-4 5-4 12-2 14 10 2 8 1 16-1 20 h-6 c-2-12-8-16-15-16-8 0-14 6-18 14z" fill="#2a1810"/>`
  }
  if (kind === 'recede') {
    return `<path d="M23 32 c6-8 12-10 17-8 6-2 14 0 18 8 v7 c-8-8-12-7-18-6-6 1-11 4-17 10z" fill="#3a2216"/>`
  }
  if (kind === 'bald') {
    return `<path d="M26 30 c8-6 20-6 28 0" fill="none" stroke="#5a3824" stroke-width="1.5" stroke-linecap="round"/>`
  }
  if (kind === 'wig') {
    return `<path d="M20 30 c4-14 12-18 20-18s16 4 20 18 v16 c-6-14-12-16-20-16s-14 2-20 16z" fill="#efe4cc" stroke="#5a3824" stroke-width="1.2"/>`
  }
  if (kind === 'cap') {
    return `<ellipse cx="40" cy="24" rx="20" ry="7" fill="#4a2c1e"/><path d="M22 28 c12-12 24-12 36 0" fill="#6b3e28"/>`
  }
  if (kind === 'topknot') {
    return `<ellipse cx="40" cy="14" rx="6" ry="7" fill="#2a1810"/><path d="M22 34 c8-16 14-20 18-20s10 4 18 20 v8 c-8-12-12-14-18-14s-10 2-18 14z" fill="#2a1810"/>`
  }
  if (kind === 'guan') {
    return `<rect x="33" y="10" width="14" height="9" rx="1.5" fill="#5c331f"/><path d="M22 32 c12-14 24-14 36 0 v6 c-10-10-16-10-18-10s-8 0-18 12z" fill="#2a1810"/>`
  }
  if (kind === 'silver') {
    return `<path d="M21 34 c6-16 12-20 19-20s13 4 19 20 v8 c-6-12-11-14-19-14s-13 2-19 14z" fill="#c9bba4"/>`
  }
  if (kind === 'round') {
    return `<path d="M20 36 c4-18 12-22 20-22s16 4 20 22 v6 c-7-14-13-16-20-16s-13 2-20 16z" fill="#3a2216"/>`
  }
  if (kind === 'side') {
    return `<path d="M21 32 c8-14 14-16 19-16 8 0 16 4 19 16 v8 c-6-10-12-12-19-12s-13 2-19 14z" fill="#3a2216"/>`
  }
  return `<path d="M22 32 c8-14 13-16 18-16s11 2 18 16 v10 c-6-10-11-12-18-12s-12 2-18 14z" fill="#3a2216"/>`
}

function extra(kind) {
  if (kind === 'round-glasses') {
    return `<circle cx="33" cy="42" r="6.2" fill="none" stroke="#2a1810" stroke-width="1.5"/><circle cx="47" cy="42" r="6.2" fill="none" stroke="#2a1810" stroke-width="1.5"/><path d="M39.2 42h1.6" stroke="#2a1810" stroke-width="1.3"/>`
  }
  if (kind === 'rect-glasses') {
    return `<rect x="27" y="38" width="12" height="8.5" rx="1.2" fill="none" stroke="#2a1810" stroke-width="1.4"/><rect x="41" y="38" width="12" height="8.5" rx="1.2" fill="none" stroke="#2a1810" stroke-width="1.4"/><path d="M39 42h2" stroke="#2a1810" stroke-width="1.2"/>`
  }
  if (kind === 'stache' || kind === 'stache-luxun') {
    return `<path d="M31 53c6-5 12-5 18 0c-5 2-7 2-9 1s-4 1-9-1z" fill="#2a1810"/>`
  }
  if (kind === 'beard' || kind === 'beard-short') {
    return `<path d="M30 54c6 8 14 8 20 0c-2 10-8 14-10 14s-8-4-10-14z" fill="#3a2216"/>`
  }
  if (kind === 'beard-long' || kind === 'beard-plato') {
    return `<path d="M29 53c7 6 15 6 22 0v6c-4 14-8 18-11 20s-7-4-11-18z" fill="#3a2216"/>`
  }
  return ''
}

export function portraitSvg(author, uid = '0') {
  const look = LOOK[author.short] || { hair: 'crop', extra: 'none', coat: '#3a2218' }
  const clip = `ov-${author.slug}-${uid}`
  return `
    <svg viewBox="0 0 80 100" aria-hidden="true">
      <defs>
        <clipPath id="${clip}"><ellipse cx="40" cy="40" rx="27" ry="33"/></clipPath>
      </defs>
      <ellipse cx="40" cy="40" rx="29" ry="35" fill="#5c331f"/>
      <g clip-path="url(#${clip})">
        <ellipse cx="40" cy="40" rx="27" ry="33" fill="#edd6b0"/>
        <path d="M8 58c18 22 46 22 64 0v30H8z" fill="${look.coat}"/>
        <path d="M34 52h12v12c-2 4-10 4-12 0z" fill="#e2b889"/>
        <ellipse cx="40" cy="40" rx="15" ry="18" fill="#e2b889" stroke="#6b3e28" stroke-width="1.1"/>
        ${hair(look.hair)}
        <ellipse cx="26" cy="42" rx="3.2" ry="4.2" fill="#e2b889"/>
        <ellipse cx="54" cy="42" rx="3.2" ry="4.2" fill="#e2b889"/>
        <circle cx="34" cy="41" r="1.6" fill="#2a1810"/>
        <circle cx="46" cy="41" r="1.6" fill="#2a1810"/>
        ${extra(look.extra)}
        <path d="M36 48c2.4 2.4 5.6 2.4 8 0" fill="none" stroke="#7a4a32" stroke-width="1.15" stroke-linecap="round"/>
      </g>
      <ellipse cx="40" cy="40" rx="27" ry="33" fill="none" stroke="#d4b483" stroke-width="1.7"/>
      <text x="40" y="92" text-anchor="middle" fill="#f0e2cc" font-size="10">${author.short}</text>
    </svg>
  `
}

function rotated(list, n) {
  const i = n % list.length
  return list.slice(i).concat(list.slice(0, i))
}

function chipRow(authors, key) {
  const make = (copy) =>
    authors
      .map(
        (author, i) => `
        <a class="portrait-chip" href="./author.html?id=${encodeURIComponent(author.slug)}" title="${author.name}">
          ${portraitSvg(author, `${key}${copy}${i}`)}
        </a>`,
      )
      .join('')
  return `<div class="marquee-row">${make('l')}${make('r')}</div>`
}

export function portraitBanner(authors) {
  return `
    <aside class="portrait-rail" aria-label="作者头像">
      <p class="banner-kicker">书盘里的人</p>
      <div class="marquee">${chipRow(authors, 'a')}</div>
      <div class="marquee marquee-rev">${chipRow(rotated(authors, 6), 'b')}</div>
      <div class="marquee">${chipRow(rotated(authors, 13), 'c')}</div>
      <div class="marquee marquee-rev">${chipRow(rotated(authors, 20), 'd')}</div>
    </aside>
  `
}
