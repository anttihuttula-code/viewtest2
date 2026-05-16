/** @type {Record<string, { label: string; tier: string }>} */
export const BADGE_META = {
  'trusted-newcomer': { label: 'Trusted Newcomer', tier: 'newcomer' },
  community: { label: 'Community Driver', tier: 'community' },
  trusted: { label: 'Trusted Driver', tier: 'trusted' },
  oldschool: { label: 'OldSchool Driver', tier: 'oldschool' },
  founding: { label: 'Founding Driver', tier: 'founding' },
};

/** @type {Record<string, string>} */
export const BADGE_IMAGES = {
  'trusted-newcomer': 'assets/badge-trusted-newcomer.png',
  community: 'assets/badge-community.png',
  trusted: 'assets/badge-trusted.png',
  oldschool: 'assets/badge-oldschool.png',
  founding: 'assets/badge-founding.png',
};

/**
 * @param {string} badgeId
 * @param {'icon' | 'label' | 'hero'} [variant]
 * @returns {string}
 */
export function renderBadgeIcon(badgeId, variant = 'icon') {
  const meta = BADGE_META[badgeId] ?? BADGE_META.community;
  const src = BADGE_IMAGES[badgeId] ?? BADGE_IMAGES.community;
  const tier = meta.tier;
  const alt = `${meta.label} badge`;

  const sizes = {
    icon: { width: 36, height: 36 },
    hero: { width: 64, height: 64 },
  };
  const { width, height } = sizes[variant] ?? sizes.icon;

  return `<img class="badge-img badge-img--${variant} badge-img--${tier}" src="${src}" alt="${alt}" width="${width}" height="${height}" loading="lazy">`;
}
