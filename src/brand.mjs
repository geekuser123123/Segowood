// Brand mark — a teardrop badge holding a sego lily, Utah's state flower, in bloom.
/** Logo mark SVG. `id` must be unique per page instance. */
export function markSvg(id = 'sw', cls = 'brand__mark') {
  return `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E3550"/><stop offset="1" stop-color="#2A2338"/></linearGradient></defs><path d="M24 3c6 6 18 13 18 25a18 18 0 0 1-36 0C6 16 18 9 24 3Z" fill="url(#${id})"/><path d="M24 26.6 16.4 20c-1.6-1.4-1.4-3.6.4-4.4 3-1.2 5.8.4 7.2 3.4 1.4-3 4.2-4.6 7.2-3.4 1.8.8 2 3 .4 4.4Z" fill="#FBF6EE"/><path d="M24 26.6c-2.6 2.6-5.6 3.6-8.6 3-1.8-.4-2.4-2.4-1-3.6 2.6-2.2 6-2 9.6.6Zm0 0c2.6 2.6 5.6 3.6 8.6 3 1.8-.4 2.4-2.4 1-3.6-2.6-2.2-6-2-9.6.6Z" fill="#EEE4D4"/><path d="M24 26.6c-1.6-1.6-3.6-2.4-5.6-2.4M24 26.6c1.6-1.6 3.6-2.4 5.6-2.4M24 26.6V20" stroke="#8C6BB0" stroke-width="1.2" fill="none" stroke-linecap="round"/><circle cx="24" cy="25.8" r="2.2" fill="#E8B83A"/><path d="M24 29v13" stroke="#7FA86A" stroke-width="1.8" stroke-linecap="round"/><path d="M24 37c-3-.4-5.4-2-6.4-4.2 3 .2 5.2 1.6 6.4 4.2Z" fill="#7FA86A"/><path d="M24 3c6 6 18 13 18 25a18 18 0 0 1-36 0C6 16 18 9 24 3Z" fill="none" stroke="#E8B83A" stroke-width="1.6"/></svg>`;
}

export const markFile = () =>
  markSvg('g', 'mark').replace('<svg class="mark"', '<svg xmlns="http://www.w3.org/2000/svg"').replace(' aria-hidden="true" focusable="false"', '');
