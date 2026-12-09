import { el } from '../util.js';

// Symbols drawn on a 64×64 grid with the current colour (each symbol sets its own colour in CSS).
const SYMBOLS = [
  {
    id: 'silence',
    label: 'Silence',
    svg:
      '<circle cx="32" cy="32" r="25"/><circle cx="23" cy="26" r="2.6" fill="currentColor" stroke="none"/>' +
      '<circle cx="41" cy="26" r="2.6" fill="currentColor" stroke="none"/><path d="M24 42h16"/>' +
      '<rect x="28.5" y="31" width="7" height="27" rx="3.5" fill="currentColor" stroke="none"/>',
  },
  {
    id: 'whisper',
    label: 'Partner work · whisper',
    svg:
      '<circle cx="18" cy="28" r="7"/><path d="M6 54a12 12 0 0 1 24 0"/>' +
      '<circle cx="46" cy="28" r="7"/><path d="M34 54a12 12 0 0 1 24 0"/>' +
      '<path d="M24 6h16a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-6l-4 4v-4h-6a4 4 0 0 1-4-4v-6a4 4 0 0 1 4-4z"/>' +
      '<g fill="currentColor" stroke="none"><circle cx="27" cy="13" r="1.6"/><circle cx="32" cy="13" r="1.6"/><circle cx="37" cy="13" r="1.6"/></g>',
  },
  {
    id: 'group',
    label: 'Group work',
    svg:
      '<circle cx="32" cy="18" r="7"/><path d="M20 44a12 12 0 0 1 24 0"/>' +
      '<circle cx="13" cy="30" r="6"/><path d="M3 54a10 10 0 0 1 20 0"/>' +
      '<circle cx="51" cy="30" r="6"/><path d="M41 54a10 10 0 0 1 20 0"/><path d="M22 58h20"/>',
  },
  {
    id: 'hand',
    label: 'Raise your hand',
    svg:
      '<circle cx="28" cy="24" r="7.5"/><path d="M12 58a16 16 0 0 1 32 0"/>' +
      '<path d="M40 44 49 19"/><path d="M45.5 16.5v-6a2.2 2.2 0 0 1 4.4 0v4M49.9 14v-6.5a2.2 2.2 0 0 1 4.4 0v8.5M54.3 16v-5a2.2 2.2 0 0 1 4.4 0v8c0 5-3 8-8 8"/>',
  },
];

const draw = (symbol) =>
  `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbol.svg}</svg>`;

export default {
  type: 'worksymbols',
  title: 'Work mode',
  icon: 'silence',
  defaultSize: { w: 0.22, h: 0.5 },

  create(body, ctx) {
    const st = ctx.state;
    st.symbol ??= SYMBOLS[0].id;

    const symbolEl = el('button', {
      class: 'work-symbol',
      title: 'Next symbol',
      // tapping the big symbol steps through them (the chooser is hidden in small widgets)
      onclick: () => {
        const i = SYMBOLS.findIndex((s) => s.id === st.symbol);
        choose(SYMBOLS[(i + 1) % SYMBOLS.length].id);
      },
    });
    const labelEl = el('p', { class: 'work-label' });
    const choices = SYMBOLS.map((s) => {
      const b = el('button', {
        class: `work-choice work-${s.id}`,
        title: s.label,
        'aria-label': s.label,
        onclick: () => choose(s.id),
      });
      b.innerHTML = draw(s);
      return b;
    });
    const root = el('div', { class: 'work' }, symbolEl, labelEl, el('div', { class: 'work-choices' }, choices));
    body.append(root);

    function choose(id) {
      st.symbol = id;
      ctx.save();
      render();
    }

    function render() {
      const symbol = SYMBOLS.find((s) => s.id === st.symbol) ?? SYMBOLS[0];
      root.dataset.symbol = symbol.id;
      symbolEl.innerHTML = draw(symbol);
      symbolEl.setAttribute('aria-label', `${symbol.label} – next symbol`);
      labelEl.textContent = symbol.label;
      choices.forEach((b, i) => {
        const on = SYMBOLS[i].id === symbol.id;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
    }

    render();
  },
};
