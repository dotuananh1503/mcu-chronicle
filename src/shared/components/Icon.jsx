import React from 'react';

const paths = {
  brand: 'M12 1.8 21 7v10l-9 5.2L3 17V7z M7 15V9l5 4 5-4v6',
  timeline: 'M8 3v18 M8 6h10 M8 12h7 M8 18h10 M4 6h.01 M4 12h.01 M4 18h.01',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M22 21v-2a4 4 0 0 0-3-3.9 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M17 3.2a4 4 0 0 1 0 7.6',
  orbit: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z M3 9a26 26 0 0 0 16 10 M5 5a26 26 0 0 0 16 10',
  book: 'M12 5c-2-2-6-2-9-1v15c3-1 7-1 9 1 2-2 6-2 9-1V4c-3-1-7-1-9 1v15',
  gem: 'M12 2 21 8v8l-9 6-9-6V8z M12 2v20 M3 8l9 4 9-4 M7 5l10 14',
  infinity: 'M12 12c-2-3-3.5-5-6-5a5 5 0 0 0 0 10c2.5 0 4-2 6-5s3.5-5 6-5a5 5 0 0 1 0 10c-2.5 0-4-2-6-5z',
  mutant: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M7 7l10 10 M17 7 7 17',
  arrowRight: 'M4 12h15m-6-6 6 6-6 6',
  arrowLeft: 'M20 12H5m6-6-6 6 6 6',
  arrowDown: 'M12 4v15m-6-6 6 6 6-6',
  arrowUp: 'M12 20V5m-6 6 6-6 6 6',
  arrowUpRight: 'M6 18 18 6 M8 6h10v10',
  chevron: 'm6 9 6 6 6-6',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0z M15 15l5 5',
  star: 'm12 2 3 6.1 6.7 1-4.9 4.8 1.2 6.7-6-3.2-6 3.2 1.2-6.7-4.9-4.8 6.7-1z',
  check: 'm5 12 4 4L19 6',
  plus: 'M12 5v14 M5 12h14',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M12 6v6l4 2',
  calendar: 'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M16 3v4 M8 3v4 M3 10h18',
  film: 'M4 4h16v16H4z M8 4v16 M16 4v16 M4 9h4 M4 15h4 M16 9h4 M16 15h4',
  close: 'M6 6l12 12 M18 6 6 18',
  person: 'M20 21v-2a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v2 M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
  spark: 'm12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',
  image: 'M4 4h16v16H4z M4 17l5-5 4 4 3-3 4 4 M16 8h.01',
  alert: 'M12 8v5 M12 17h.01 M12 2 2 20h20z',
  play: 'm8 5 12 7-12 7z',
  link: 'M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2 M14 11a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2',
};

export function Icon({ name, className = '' }) {
  return <svg className={`icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
