const doodle = `
<svg viewBox="0 0 120 132" fill="none">
  <g class="pup-draw">
    <ellipse class="ear" cx="26" cy="58" rx="15" ry="21" fill="#ffe27a" stroke="#5a3818" stroke-width="2.6" stroke-linejoin="round"/>
    <ellipse class="ear" cx="94" cy="56" rx="15" ry="21" fill="#ffe27a" stroke="#5a3818" stroke-width="2.6" stroke-linejoin="round"/>
    <ellipse cx="60" cy="80" rx="41" ry="37" fill="#ffe27a" stroke="#5a3818" stroke-width="2.8"/>
    <g class="hat">
      <ellipse cx="60" cy="44" rx="29" ry="17" fill="#6b3e22" stroke="#3d2414" stroke-width="2"/>
      <ellipse cx="60" cy="37" rx="20" ry="9" fill="#8a5530"/>
      <circle cx="61" cy="24" r="5.5" fill="#4a2c18"/>
    </g>
    <circle cx="47" cy="76" r="3.6" fill="#2a1a10"/>
    <circle cx="73" cy="76" r="3.6" fill="#2a1a10"/>
    <ellipse cx="38" cy="84" rx="7" ry="4" fill="#f0b3a4"/>
    <ellipse cx="82" cy="84" rx="7" ry="4" fill="#f0b3a4"/>
    <path d="M54 88 q6 7 12 0" stroke="#2a1a10" stroke-width="2.2" stroke-linecap="round"/>
    <ellipse cx="40" cy="112" rx="11" ry="7" fill="#ffe27a" stroke="#5a3818" stroke-width="2.2"/>
    <ellipse cx="80" cy="112" rx="11" ry="7" fill="#ffe27a" stroke="#5a3818" stroke-width="2.2"/>
  </g>
</svg>
`

export function pupSwap(extraClass = '') {
  return `<div class="pup-doodle ${extraClass}" aria-hidden="true">${doodle}</div>`
}
