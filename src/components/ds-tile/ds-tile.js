/**
 * Tuile d'accès rapide (« Mes réservations », « Infos trafique »). Composant Figma : `mes réservations` (137:3451).
 *
 * La propriété Figma `click` devient l'attribut `click` :
 * `Variant2` = survol, `Variant3` = pressé. Ces apparences s'appliquent aussi au survol
 * et à l'appui réels. Avec `href`, la tuile est un lien ; sans, c'est un bouton.
 *
 * La tuile prend la largeur et la hauteur de son conteneur.
 *
 * @element ds-tile
 * @summary Tuile cliquable : une icône au-dessus d'un libellé.
 *
 * @attr {"Default"|"Variant2"|"Variant3"} click - Variante Figma. Variant2 = survol, Variant3 = pressé.
 * @attr {string} href - Adresse du lien. Sans `href`, la tuile est un `<button>`.
 *
 * @slot icon - Icône (SVG en `currentColor` pour suivre la couleur du libellé).
 * @slot - Libellé.
 *
 * @csspart control - Le lien ou le bouton natif.
 *
 * @fires click - Événement natif.
 */
export class DsTile extends HTMLElement {
  static observedAttributes = ['href'];

  constructor() {
    super();
    this.attachShadow({ mode: 'open', delegatesFocus: true });
  }

  connectedCallback() {
    if (!this.hasAttribute('click')) this.setAttribute('click', 'Default');
    this._render();
  }

  attributeChangedCallback() {
    if (this.isConnected) this._render();
  }

  _render() {
    const href = this.getAttribute('href');
    const content = `<span class="icon"><slot name="icon"></slot></span><span class="label"><slot></slot></span>`;
    this.shadowRoot.innerHTML = `<style>${DsTile.styles}</style>${
      href ? `<a part="control" href="${href.replace(/"/g, '&quot;')}">${content}</a>` : `<button part="control" type="button">${content}</button>`
    }`;
  }

  static styles = /* css */ `
    :host { display: block; block-size: 100%; }

    [part="control"] {
      all: unset;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: var(--tile-gap);
      inline-size: 100%;
      block-size: 100%;
      border-radius: var(--tile-radius);
      background: var(--tile-bg);
      color: var(--tile-text);
      font-family: var(--tile-font-family);
      font-size: var(--tile-font-size);
      font-weight: var(--tile-font-weight);
      line-height: var(--tile-line-height);
      text-align: center;
      cursor: pointer;
    }
    .icon { display: flex; }
    ::slotted([slot="icon"]) { display: flex; }
    .icon:not(:has(::slotted(*))) { display: none; }

    /* Variant2 = survol */
    :host([click="Variant2"]) [part="control"],
    [part="control"]:hover { background: var(--tile-bg-hover); color: var(--tile-text-hover); }

    /* Variant3 = pressé */
    :host([click="Variant3"]) [part="control"],
    [part="control"]:active { background: var(--tile-bg-press); color: var(--tile-text-press); }

    /* Focus clavier : absent de Figma, reprend feedback/focus ; épaisseur par défaut du navigateur */
    [part="control"]:focus-visible { outline: medium solid var(--tile-focus-ring); }
  `;
}

if (!customElements.get('ds-tile')) customElements.define('ds-tile', DsTile);
