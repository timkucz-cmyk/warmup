/* Icons */
'use strict';
const F = 'fill="currentColor" stroke="none"';
const ICONS = {
  mischen: '<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/>',
  hell: '<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>',
  vollbild: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  hilfe: '<circle cx="12" cy="12" r="9"/><path d="M9.300 9.300a2.700 2.700 0 1 1 3.900 2.500c-.8.400-1.200.9-1.200 1.900M12 16.800v.1"/>',
  zu: '<path d="M6 6l12 12M18 6L6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  start: `<path ${F} d="M8 4.800v14.400a.8.800 0 0 0 1.200.7l11-7.200a.8.800 0 0 0 0-1.400l-11-7.200A.8.800 0 0 0 8 4.800z"/>`,
  halt: `<g ${F}><rect x="6" y="4.500" width="4.200" height="15" rx="1.200"/><rect x="13.800" y="4.500" width="4.200" height="15" rx="1.200"/></g>`,
  vor: '<path d="M9 5l7 7-7 7"/>',
  rueck: '<path d="M15 5l-7 7 7 7"/>',
  laut: `<path ${F} d="M2.500 9.500v5H6l4.500 4v-13L6 9.500z"/><path d="M13.500 9.500a3.500 3.500 0 0 1 0 5M16 7a7 7 0 0 1 0 10M18.500 4.500a10.500 10.500 0 0 1 0 15"/>`,
  haken: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
  allein: `<g ${F}><circle cx="12" cy="7" r="4.200"/><path d="M4 21.500a8 8.500 0 0 1 16 0z"/></g>`,
  zweit: `<g ${F}><circle cx="6.500" cy="8.500" r="3.300"/><path d="M.8 20a5.700 6.500 0 0 1 11 0z"/><circle cx="17.500" cy="8.500" r="3.300"/><path d="M12.200 20a5.700 6.500 0 0 1 11 0z"/></g>`,
  plenum: `<rect x="3.500" y="2.500" width="17" height="9.500" rx="1.200"/><g ${F}><circle cx="5" cy="16.500" r="2"/><circle cx="12" cy="16.500" r="2"/><circle cx="19" cy="16.500" r="2"/><path d="M1.500 22a3.500 3 0 0 1 7 0zM8.500 22a3.500 3 0 0 1 7 0zM15.500 22a3.500 3 0 0 1 7 0z"/></g>`,
  denken: '<path d="M9 18h6M10 21.300h4M8.500 15c0-1.700-2.500-2.900-2.500-6a6 6 0 0 1 12 0c0 3.100-2.500 4.300-2.500 6z"/>',
  wechseln: '<path d="M20 11a8 8 0 0 0-14.500-3.500L4 9.500M4 4.500v5h5M4 13a8 8 0 0 0 14.500 3.500l1.500-2M20 19.500v-5h-5"/>',
  auge: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>',
  stumm: `<path ${F} d="M2.500 9.500v5H6l4.500 4v-13L6 9.500z"/><path d="M14.500 9.500l5 5M19.500 9.500l-5 5"/>`,
};
const icon = (n) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
