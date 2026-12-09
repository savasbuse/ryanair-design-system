/**
 * Colonne de liens du pied de page (« Réservez et Gérez », « Ryanair », « Aide »).
 * Dans Figma, ce sont des calques du cadre `footer` (101:2912, 101:2913, 101:2917), pas un composant.
 *
 * @element ds-footer-column
 * @summary Titre jaune et liste de liens blancs.
 *
 * @attr {string} title - Titre de la colonne. Il nomme aussi la navigation pour les lecteurs d'écran.
 *
 * @slot - Les liens (`<a>`).
 *
 * @csspart title - Le titre.
 */
export class DsFooterColumn extends HTMLElement {
  static observedAttributes = ['title'];
  static #count = 0;

  constructor() {
    super();
    const id = `ds-footer-column-${++DsFooterColumn.#count}`;
    this.attachShadow({ mode: 'open' }).innerHTML = `<style>${DsFooterColumn.styles}</style>
      <nav aria-labelledby="${id}"><h2 part="title" id="${id}"></h2><div class="links"><slot></slot></div></nav>`;
  }

  connectedCallback() {
    this._sync();
  }

  attributeChangedCallback() {
    this._sync();
  }

  _sync() {
    const h = this.shadowRoot.querySelector('h2');
    if (h) h.textContent = this.getAttribute('title') ?? '';
  }

  static styles = /* css */ `
    :host { display: block; font-family: var(--footer-column-font-family); }
    nav { display: flex; flex-direction: column; gap: var(--footer-column-gap); }
    h2 {
      margin: 0;
      color: var(--footer-column-title);
      font-size: var(--footer-column-title-size);
      line-height: var(--footer-column-title-line-height);
      font-weight: var(--footer-column-title-weight);
    }
    .links { display: flex; flex-direction: column; }
    ::slotted(a) {
      color: var(--footer-column-text);
      font-size: var(--footer-column-size);
      line-height: var(--footer-column-line-height);
      font-weight: var(--footer-column-weight);
      text-decoration: none;
    }
    ::slotted(a:hover) { text-decoration: underline; }
    ::slotted(a:focus-visible) { outline: medium solid var(--footer-column-focus-ring); }
  `;
}

if (!customElements.get('ds-footer-column')) customElements.define('ds-footer-column', DsFooterColumn);
