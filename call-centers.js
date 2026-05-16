import { CALL_CENTERS } from './data.js';

/**
 * @param {import('./data.js').CallCenter} center
 * @returns {string}
 */
function renderCallCenterRow(center) {
  const tel = center.phone.replace(/\s/g, '');
  return `
    <li class="call-center-row">
      <img class="call-center-row__logo" src="${center.logo}" alt="" width="44" height="44" loading="lazy"/>
      <div class="call-center-row__info">
        <span class="call-center-row__name">${center.name}</span>
        <span class="call-center-row__meta">${center.region}</span>
        <span class="call-center-row__phone">${center.phoneDisplay}</span>
      </div>
      <a class="btn btn--gold btn--compact call-center-row__call" href="tel:${tel}">Call</a>
    </li>`;
}

/**
 * @returns {string}
 */
export function renderCallCentersPanel() {
  const bookings = CALL_CENTERS.filter((c) => c.type === 'booking');
  const kela = CALL_CENTERS.filter((c) => c.type === 'kela');

  return `
    <h2 id="call-centers-title" class="panel-title">Call centers</h2>
    <p class="panel-subtitle">Local dispatch numbers — call directly, no booking through TaxiRadar</p>

    <section class="call-centers-group">
      <h3 class="call-centers-group__title">Local taxi bookings</h3>
      <ul class="call-centers-list">
        ${bookings.map(renderCallCenterRow).join('')}
      </ul>
    </section>

    <section class="call-centers-group">
      <h3 class="call-centers-group__title">KELA-Taksi dispatchers</h3>
      <p class="call-centers-group__hint">Healthcare transport dispatch — regional numbers</p>
      <ul class="call-centers-list">
        ${kela.map(renderCallCenterRow).join('')}
      </ul>
    </section>`;
}
