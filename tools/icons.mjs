// Line icons, drawn on a 48 unit grid in the current text color. Shared by the build
// (the {% icon "name" %} shortcode) and by `npm run check`, which makes sure every
// icon named in site.json is one of these.
export const ICONS = {
  // For the "what people notice" tiles on the home page
  move: '<path d="M6 19c6-7 12-7 18 0s12 7 18 0"/><path d="M6 31c6-7 12-7 18 0s12 7 18 0"/>',
  posture: '<circle cx="24" cy="9" r="4"/><path d="M24 15v27"/><path d="M13 21c5 2.5 17 2.5 22 0"/><path d="M15 33c4 2.5 14 2.5 18 0"/>',
  relief: '<path d="M10 38C10 20 22 10 38 10c0 16-10 28-28 28z"/><path d="M10 38 26 22"/>',
  breath: '<path d="M6 18h21a5 5 0 1 0-5-5"/><path d="M6 26h29a5 5 0 1 1-5 5"/><path d="M6 34h13"/>',
  energy: '<circle cx="24" cy="24" r="7"/><path d="M36 24h5M32.5 32.5 36 36M24 36v5M15.5 32.5 12 36M12 24H7M15.5 15.5 12 12M24 12V7M32.5 15.5 36 12"/>',
  aware: '<path d="M4 24s7-12 20-12 20 12 20 12-7 12-20 12S4 24 4 24z"/><circle cx="24" cy="24" r="5"/>',
  heart: '<path d="M24 38s-13-7.6-13-17a7 7 0 0 1 13-3.6A7 7 0 0 1 37 21c0 9.4-13 17-13 17z"/>',
  leaf: '<path d="M10 38C10 20 22 10 38 10c0 16-10 28-28 28z"/><path d="M10 38 26 22"/>',
  // For contact details and links
  phone: '<path d="M17 7l4 9-4.5 3a22 22 0 0 0 12.5 12.5l3-4.5 9 4v6a3 3 0 0 1-3 3C20.5 40 8 27.5 8 10a3 3 0 0 1 3-3z"/>',
  mail: '<rect x="6" y="11" width="36" height="26" rx="4"/><path d="m8 14 16 12 16-12"/>',
  pin: '<path d="M24 42s12-11.2 12-21a12 12 0 0 0-24 0c0 9.8 12 21 12 21z"/><circle cx="24" cy="21" r="4"/>',
  clock: '<circle cx="24" cy="24" r="17"/><path d="M24 14v10l7 4"/>',
  arrow: '<path d="M10 24h28M28 14l10 10-10 10"/>',
  menu: '<path d="M8 15h32M8 24h32M8 33h32"/>',
  close: '<path d="M12 12l24 24M36 12 12 36"/>',
};

// The names a tile in site.json can use.
export const TILE_ICONS = ["move", "posture", "relief", "breath", "energy", "aware", "heart", "leaf"];

export const icon = (name, cls = "") =>
  `<svg class="icon ${cls}" viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ICONS.leaf}</svg>`;

// The mark: two leaves mirrored on the body's midline.
export const MARK =
  '<svg class="mark" viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M24 42C13 38 7.5 26 9.5 10 18 12 24 20 24 31"/><path d="M24 42c11-4 16.5-16 14.5-32C30 12 24 20 24 31"/><path d="M24 6v36"/></svg>';
