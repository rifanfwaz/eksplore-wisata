// Pembantu kecil untuk DOM.

export const $ = (selektor, akar = document) => akar.querySelector(selektor);
export const $$ = (selektor, akar = document) => [...akar.querySelectorAll(selektor)];

/** Membuat elemen dari string HTML (satu elemen akar). */
export function buatEl(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

export function tunda(fn, ms = 200) {
  let id;
  return (...args) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...args), ms);
  };
}
