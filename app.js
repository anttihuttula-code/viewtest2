import { DRIVERS, AREA_STATS, QUICK_DESTINATIONS } from './data.js';
import { BADGE_META, renderBadgeIcon } from './badges.js';
import { renderKelaInfo } from './kela.js';
import { renderCallCentersPanel } from './call-centers.js';

const $ = (sel, root = document) => root.querySelector(sel);

function stars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  let html = '';
  for (let i = 0; i < 5; i++) {
    if (i < full) html += '<span class="star star--full">★</span>';
    else if (i === full && half) html += '<span class="star star--half">★</span>';
    else html += '<span class="star">★</span>';
  }
  return html;
}

function renderDriverCard(driver) {
  const badge = BADGE_META[driver.badge];
  return `
    <article class="driver-card" data-driver-id="${driver.id}">
      <div class="driver-card__inner">
        <div class="driver-card__top">
          <div class="driver-card__photo-wrap">
            <img class="driver-card__photo" src="${driver.photo}" alt="" width="76" height="76" loading="lazy"/>
            <span class="driver-card__status ${driver.available ? 'driver-card__status--on' : ''}" aria-label="${driver.available ? 'Available' : 'Unavailable'}"></span>
            <span class="driver-card__badge-icon">${renderBadgeIcon(driver.badge)}</span>
          </div>
          <div class="driver-card__main">
            <div class="driver-card__head">
              <h3 class="driver-card__name">${driver.name}</h3>
              <p class="driver-card__distance">${driver.distance} · ${driver.eta}</p>
            </div>
            <p class="driver-card__vehicle">${driver.vehicle}</p>
            <div class="driver-card__rating">
              ${stars(driver.rating)}
              <span class="driver-card__rating-value">${driver.rating.toFixed(1)}</span>
              <span class="driver-card__reviews">(${driver.reviewCount})</span>
            </div>
            <p class="driver-card__badge-label">${badge.label}</p>
            ${renderKelaInfo(driver)}
          </div>
        </div>
        <div class="driver-card__actions">
          <button type="button" class="btn btn--ghost btn-show-more" data-driver-id="${driver.id}">Show more</button>
          <a class="btn btn--gold btn-call" href="tel:${driver.phone.replace(/\s/g, '')}" ${driver.available ? '' : 'aria-disabled="true" tabindex="-1"'}>Call</a>
        </div>
      </div>
    </article>`;
}

function renderQuickActions() {
  const icons = {
    home: '<path d="M4 10.5L12 4l8 6.5V20a1 1 0 01-1 1h-5v-6H10v6H5a1 1 0 01-1-1v-9.5z"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"/>',
    plane: '<path d="M2 12h6l2-5 4 10 2-5h6"/>',
    star: '<path d="M12 2l2.9 6.3L22 9.3l-5 4.6L18.2 22 12 18.5 5.8 22 7 13.9l-5-4.6 7.1-1z"/>',
    grid: '<circle cx="6" cy="6" r="1.5"/><circle cx="12" cy="6" r="1.5"/><circle cx="18" cy="6" r="1.5"/><circle cx="6" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/>',
  };

  return QUICK_DESTINATIONS.map(
    (d) => `
    <button type="button" class="quick-btn" data-dest="${d.id}">
      <span class="quick-btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">${icons[d.icon]}</svg></span>
      <span class="quick-btn__label">${d.label}</span>
    </button>`
  ).join('');
}

function openPanel(panelId, bodyId, renderContent, bodyClass = '') {
  closeAllPanels();
  const panel = $(panelId);
  const body = $(bodyId);
  body.className = `profile-panel__body${bodyClass ? ` ${bodyClass}` : ''}`;
  body.innerHTML = renderContent();
  panel.hidden = false;
  panel.setAttribute('aria-hidden', 'false');
  document.body.classList.add('panel-open');
  panel.querySelector('.profile-panel__close')?.focus();
}

function closePanel(panelId) {
  const panel = $(panelId);
  if (!panel) return;
  panel.hidden = true;
  panel.setAttribute('aria-hidden', 'true');
  if (!document.querySelector('.profile-panel:not([hidden])')) {
    document.body.classList.remove('panel-open');
  }
}

function closeAllPanels() {
  document.querySelectorAll('.profile-panel').forEach((p) => {
    p.hidden = true;
    p.setAttribute('aria-hidden', 'true');
  });
  document.body.classList.remove('panel-open', 'profile-open');
}

function openProfile(driverId) {
  const driver = DRIVERS.find((d) => d.id === driverId);
  if (!driver) return;

  const badge = BADGE_META[driver.badge];

  openPanel('#profile-panel', '#profile-body', () => `
    <div class="profile-hero">
      <img class="profile-hero__photo" src="${driver.photo}" alt="" width="128" height="128"/>
      <span class="profile-hero__badge">${renderBadgeIcon(driver.badge, 'hero')}</span>
    </div>
    <h2 id="profile-title" class="profile-name">${driver.name}</h2>
    <p class="profile-badge-name">${badge.label}</p>
    <p class="profile-vehicle">${driver.vehicle}</p>
    <div class="profile-rating">
      ${stars(driver.rating)}
      <span>${driver.rating.toFixed(1)} · ${driver.reviewCount} reviews</span>
    </div>
    <p class="profile-distance">${driver.distance} away · ${driver.eta}</p>
    ${renderKelaInfo(driver, 'profile')}
    <p class="profile-bio">${driver.bio}</p>
    <p class="profile-meta">${driver.yearsActive} years active · Verified driver</p>
    <a class="btn btn--gold btn--block profile-call" href="tel:${driver.phone.replace(/\s/g, '')}">Call ${driver.name.split(' ')[0]}</a>
  `);
}

function openCallCenters() {
  openPanel('#call-centers-panel', '#call-centers-body', renderCallCentersPanel, 'profile-panel__body--call-centers');
}

function init() {
  $('#area-stats').textContent = `${AREA_STATS.nearby} taxis nearby · ${AREA_STATS.available} available`;
  $('#location-label').textContent = AREA_STATS.locationLabel;
  $('#drivers-list').innerHTML = DRIVERS.map(renderDriverCard).join('');
  $('#quick-actions').innerHTML = renderQuickActions();

  document.getElementById('drivers-list').addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-show-more');
    if (btn) {
      e.preventDefault();
      openProfile(btn.dataset.driverId);
    }
  });

  $('#profile-close').addEventListener('click', () => closePanel('#profile-panel'));
  $('#profile-backdrop').addEventListener('click', () => closePanel('#profile-panel'));

  $('#call-centers-close').addEventListener('click', () => closePanel('#call-centers-panel'));
  $('#call-centers-backdrop').addEventListener('click', () => closePanel('#call-centers-panel'));
  $('#call-centers-btn').addEventListener('click', openCallCenters);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllPanels();
  });

  $('#menu-btn').addEventListener('click', () => {
    alert('Menu — navigation coming soon.');
  });

  $('#help-btn').addEventListener('click', () => {
    alert('Help & notifications — coming soon.');
  });

  document.querySelectorAll('.quick-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dest = btn.dataset.dest;
      if (dest === 'more') {
        alert('More destinations — coming soon.');
      } else {
        $('#search-input').value = btn.querySelector('.quick-btn__label').textContent;
        $('#search-input').focus();
      }
    });
  });

  $('#favorites-search').addEventListener('click', () => {
    alert('Saved favorites — coming soon.');
  });

  $('#location-btn').addEventListener('click', () => {
    alert('Location selector — coming soon.');
  });

  $('#view-all').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('drivers-section').scrollIntoView({ behavior: 'smooth' });
  });
}

document.addEventListener('DOMContentLoaded', init);
