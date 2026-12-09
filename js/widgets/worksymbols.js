import { el } from '../util.js';
import { ART } from './worksymbols-art.js';

// The drawings live in worksymbols-art.js; each symbol sets its own colour in CSS.
const SYMBOLS = [
  { id: 'silence', label: 'Silence' },
  { id: 'whisper', label: 'Partner work · whisper' },
  { id: 'group', label: 'Group work' },
  { id: 'hand', label: 'Raise your hand' },
];

const draw = (symbol) => {
  const { viewBox, d } = ART[symbol.id];
  return `<svg viewBox="${viewBox}" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
};

export default {
  type: 'worksymbols',
  title: 'Work mode',
  icon: 'workmode',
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
