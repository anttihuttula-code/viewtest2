/**
 * @param {import('./data.js').Driver} driver
 * @param {'card' | 'profile'} [variant]
 * @returns {string}
 */
export function renderKelaInfo(driver, variant = 'card') {
  if (!driver.kela?.drives) {
    return `<p class="kela-info kela-info--no">Private taxi · not KELA</p>`;
  }

  const { carNumber, centralName } = driver.kela;
  if (variant === 'profile') {
    return `
      <div class="kela-info kela-info--yes kela-info--profile">
        <span class="kela-info__tag">KELA-Taksi</span>
        <dl class="kela-info__details">
          <div><dt>Car number</dt><dd>${carNumber}</dd></div>
          <div><dt>Central</dt><dd>${centralName}</dd></div>
        </dl>
      </div>`;
  }

  return `
    <div class="kela-info kela-info--yes">
      <span class="kela-info__tag">KELA</span>
      <span class="kela-info__car">${carNumber}</span>
      <span class="kela-info__dot" aria-hidden="true">·</span>
      <span class="kela-info__central">${centralName}</span>
    </div>`;
}
