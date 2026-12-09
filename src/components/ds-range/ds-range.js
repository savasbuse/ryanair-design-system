/**
 * Curseur à une ou deux poignées (gamme de prix, heures de départ / d'arrivée).
 * Dans Figma, ce ne sont pas des composants mais des calques (`bar prix`, `bar heure arrive`)
 * à l'intérieur de `Component 1` (101:4791).
 *
 * Repose sur des `<input type="range">` natifs : flèches du clavier, Début/Fin, lecteurs d'écran.
 *
 * @element ds-range
 * @summary Curseur de valeur ou d'intervalle.
 *
 * @attr {string} label - Libellé au-dessus (ex. « Départ »). Facultatif.
 * @attr {string} accessible-label - Nom lu par les lecteurs d'écran quand il n'y a pas de `label` visible (ex. « Gamme de prix »).
 * @attr {number} min - Valeur minimale. Défaut : 0.
 * @attr {number} max - Valeur maximale. Défaut : 100.
 * @attr {number} step - Pas. Défaut : 1.
 * @attr {boolean} double - Deux poignées (intervalle).
 * @attr {number} value - Valeur (une poignée), ou début de l'intervalle (deux poignées).
 * @attr {number} value-end - Fin de l'intervalle (deux poignées).
 * @attr {"nombre"|"euro"|"heure"} format - Affichage des bornes et texte lu par les lecteurs d'écran. `heure` : valeurs en minutes (0–1439).
 *
 * @csspart track - La barre.
 * @csspart fill - La partie remplie.
 *
 * @fires input - Pendant le déplacement. `detail: { value, valueEnd }`.
 * @fires change - Au relâchement. `detail: { value, valueEnd }`.
 */
export class DsRange extends HTMLElement {
  static observedAttributes = ['label', 'accessible-label', 'min', 'max', 'step', 'double', 'value', 'value-end', 'format'];

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${DsRange.styles}</style>
      <div class="labels">
        <span class="label"></span>
        <span class="ends"><span class="min"></span><span class="max"></span></span>
      </div>
      <div part="track">
        <div part="fill"></div>
        <input type="range" class="a" />
        <input type="range" class="b" />
      </div>`;
    this._label = root.querySelector('.label');
    this._min = root.querySelector('.min');
    this._max = root.querySelector('.max');
    this._fill = root.querySelector('[part="fill"]');
    this._a = root.querySelector('.a');
    this._b = root.querySelector('.b');
    for (const input of [this._a, this._b]) {
      input.addEventListener('input', () => this._onInput(input, 'input'));
      input.addEventListener('change', () => this._emit('change'));
    }
  }

  connectedCallback() {
    this._sync();
  }

  attributeChangedCallback() {
    this._sync();
  }

  get value() {
    return Number(this._a.value);
  }
  get valueEnd() {
    return this.hasAttribute('double') ? Number(this._b.value) : undefined;
  }

  _num(name, fallback) {
    const v = Number(this.getAttribute(name));
    return this.hasAttribute(name) && !Number.isNaN(v) ? v : fallback;
  }

  _format(n) {
    switch (this.getAttribute('format')) {
      case 'euro':
        return `${n.toLocaleString('fr-FR')} €`;
      case 'heure':
        return `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
      default:
        return n.toLocaleString('fr-FR');
    }
  }

  _sync() {
    if (!this._a) return;
    const min = this._num('min', 0);
    const max = this._num('max', 100);
    const step = this._num('step', 1);
    const double = this.hasAttribute('double');
    const label = this.getAttribute('label') ?? '';

    this._label.textContent = label;
    this._label.hidden = !label;
    this._min.textContent = this._format(min);
    this._max.textContent = this._format(max);

    for (const input of [this._a, this._b]) Object.assign(input, { min, max, step });
    this._a.value = this._num('value', min);
    this._b.value = this._num('value-end', max);
    this._b.hidden = !double;

    const nom = label || this.getAttribute('accessible-label') || 'Valeur';
    this._a.setAttribute('aria-label', double ? `${nom}, minimum` : nom);
    this._b.setAttribute('aria-label', `${nom}, maximum`);
    this._paint();
  }

  _onInput(input, type) {
    // Les deux poignées ne se croisent pas.
    if (this.hasAttribute('double')) {
      if (input === this._a && Number(this._a.value) > Number(this._b.value)) this._a.value = this._b.value;
      if (input === this._b && Number(this._b.value) < Number(this._a.value)) this._b.value = this._a.value;
    }
    this._paint();
    this._emit(type);
  }

  _paint() {
    const min = Number(this._a.min);
    const span = Number(this._a.max) - min || 1;
    const pct = (v) => ((Number(v) - min) / span) * 100;
    const double = this.hasAttribute('double');
    const from = double ? pct(this._a.value) : 0;
    const to = double ? pct(this._b.value) : pct(this._a.value);
    this._fill.style.setProperty('--_from', `${from}%`);
    this._fill.style.setProperty('--_to', `${to}%`);
    this._a.setAttribute('aria-valuetext', this._format(Number(this._a.value)));
    this._b.setAttribute('aria-valuetext', this._format(Number(this._b.value)));
  }

  _emit(type) {
    this.dispatchEvent(new CustomEvent(type, { bubbles: true, composed: true, detail: { value: this.value, valueEnd: this.valueEnd } }));
  }

  static styles = /* css */ `
    :host {
      display: block;
      color: var(--range-text);
      font-family: var(--range-font-family);
      font-size: var(--range-size);
      line-height: var(--range-line-height);
      font-weight: var(--range-weight);
    }
    .labels { display: flex; flex-direction: column; gap: var(--range-gap); margin-block-end: var(--range-bar-gap); }
    .label[hidden] { display: none; }
    .ends { display: flex; justify-content: space-between; white-space: nowrap; }

    [part="track"] {
      position: relative;
      box-sizing: border-box;
      block-size: var(--range-track-height);
      border: var(--range-track-border-width) solid var(--range-track-border);
      border-radius: var(--range-track-radius);
    }
    [part="fill"] {
      position: absolute;
      inset-block: 0;
      inset-inline-start: var(--_from);
      inset-inline-end: calc(100% - var(--_to));
      border-radius: var(--range-track-radius);
      background: var(--range-fill);
    }

    input {
      position: absolute;
      inset: 0;
      inline-size: 100%;
      block-size: 100%;
      margin: 0;
      appearance: none;
      background: transparent;
      pointer-events: none;
    }
    input[hidden] { display: none; }
    input:focus-visible { outline: medium solid var(--range-focus-ring); }

    input::-webkit-slider-thumb {
      appearance: none;
      pointer-events: auto;
      inline-size: var(--range-thumb-size);
      block-size: var(--range-thumb-size);
      border: none;
      border-radius: var(--range-thumb-radius);
      background: var(--range-thumb-bg);
      cursor: pointer;
    }
    input::-moz-range-thumb {
      pointer-events: auto;
      inline-size: var(--range-thumb-size);
      block-size: var(--range-thumb-size);
      border: none;
      border-radius: var(--range-thumb-radius);
      background: var(--range-thumb-bg);
      cursor: pointer;
    }
    input::-webkit-slider-runnable-track { background: transparent; }
    input::-moz-range-track { background: transparent; }
  `;
}

if (!customElements.get('ds-range')) customElements.define('ds-range', DsRange);
