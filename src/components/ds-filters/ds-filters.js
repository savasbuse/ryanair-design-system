import sliders from '../../assets/icons/sliders.svg?raw';

/**
 * Bouton « Filtres » qui ouvre un panneau de filtres. Composant Figma : `Component 1` (101:4791).
 *
 * « Property 1 » devient l'attribut `property-1` : `filtres` = fermé, `filtre` = ouvert
 * (valeurs Figma). Ouvert, le panneau recouvre le contenu situé dessous, comme dans Figma.
 * Motif ARIA « disclosure » : Échap ferme et rend le focus au bouton.
 *
 * @element ds-filters
 * @summary Bouton qui déplie un panneau de filtres.
 *
 * @attr {"filtres"|"filtre"} property-1 - Variante Figma : `filtres` = fermé, `filtre` = ouvert.
 * @attr {string} label - Texte du bouton. Défaut : « Filtres ».
 *
 * @slot - Contenu du panneau : des sections `<div role="group" aria-labelledby>` contenant un titre et des `<ds-range>`.
 *
 * @csspart trigger - Le bouton.
 * @csspart panel - Le panneau.
 *
 * @fires toggle - À l'ouverture et à la fermeture. `detail: { open }`.
 */
export class DsFilters extends HTMLElement {
  static observedAttributes = ['property-1', 'label'];
  static #count = 0;

  constructor() {
    super();
    const id = `ds-filters-panel-${++DsFilters.#count}`;
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${DsFilters.styles}</style>
      <button part="trigger" type="button" aria-expanded="false" aria-controls="${id}">
        <span class="icon" aria-hidden="true">${sliders}</span><span class="label"></span>
      </button>
      <div part="panel" id="${id}" hidden><div class="content"><slot></slot></div></div>`;
    this._trigger = root.querySelector('button');
    this._label = root.querySelector('.label');
    this._panel = root.querySelector('[part="panel"]');
    this._trigger.addEventListener('click', () => this.toggle());
    this.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.open) {
        this.toggle(false);
        this._trigger.focus();
      }
    });
  }

  connectedCallback() {
    if (!this.hasAttribute('property-1')) this.setAttribute('property-1', 'filtres');
    this._sync();
  }

  attributeChangedCallback() {
    this._sync();
  }

  get open() {
    return this.getAttribute('property-1') === 'filtre';
  }

  toggle(force = !this.open) {
    this.setAttribute('property-1', force ? 'filtre' : 'filtres');
    this.dispatchEvent(new CustomEvent('toggle', { bubbles: true, composed: true, detail: { open: force } }));
  }

  _sync() {
    if (!this._trigger) return;
    this._label.textContent = this.getAttribute('label') ?? 'Filtres';
    this._trigger.setAttribute('aria-expanded', String(this.open));
    this._panel.hidden = !this.open;
  }

  static styles = /* css */ `
    :host { position: relative; display: block; font-family: var(--filters-font-family); }

    [part="trigger"] {
      all: unset;
      position: relative;
      z-index: 2;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--filters-gap);
      inline-size: 100%;
      block-size: var(--filters-height);
      padding: var(--filters-padding);
      border: var(--filters-border-width) solid var(--filters-border);
      border-radius: var(--filters-radius);
      background: var(--filters-bg);
      color: var(--filters-text);
      font-size: var(--filters-size);
      line-height: var(--filters-line-height);
      font-weight: var(--filters-weight);
      cursor: pointer;
    }
    .icon, .icon svg { display: block; }
    [part="trigger"]:focus-visible { outline: medium solid var(--filters-focus-ring); }

    /* Ouvert : un seul cadre jaune qui contient le bouton (en haut) et le panneau (dessous) */
    [part="panel"] {
      position: absolute;
      z-index: 1;
      inset-inline: 0;
      inset-block-start: 0;
      box-sizing: border-box;
      padding-block-start: var(--filters-height);
      border: var(--filters-border-width) solid var(--filters-border);
      border-radius: var(--filters-radius);
      background: var(--filters-bg);
      color: var(--filters-panel-text);
    }
    [part="panel"][hidden] { display: none; }
    .content { display: flex; flex-direction: column; gap: var(--filters-panel-gap); padding: var(--filters-panel-padding); }
    /* Une section = un groupe (role="group") : titre en gras puis curseurs */
    ::slotted([role="group"]) {
      display: flex;
      flex-direction: column;
      gap: var(--filters-gap);
      margin: 0;
      font-size: var(--filters-size);
      line-height: var(--filters-line-height);
      font-weight: var(--filters-panel-title-weight);
    }
  `;
}

if (!customElements.get('ds-filters')) customElements.define('ds-filters', DsFilters);
