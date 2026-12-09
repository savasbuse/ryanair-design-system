import chevron from '../../assets/icons/chevron-down.svg?raw';

/**
 * Menu déroulant de l'en-tête (« Suppléments de voyage », « Explorer nos offres »).
 * Réunit trois composants Figma :
 * - `supplément de voyage` (116:3004), le déclencheur : `click` = Default / Variant2 (survol) / Variant3 (ouvert) ;
 * - `Menu suppléments de voyage` (116:3143) et `Menu explorer nos offres` (116:3271), le menu :
 *   « Property 1 » = Default (fermé) / Variant2 (ouvert).
 *
 * Motif ARIA « disclosure » : le bouton porte `aria-expanded` ; Échap ferme le menu et
 * rend le focus au bouton ; un clic à l'extérieur le ferme.
 *
 * @element ds-nav-menu
 * @summary Bouton qui ouvre une liste de liens.
 *
 * @attr {string} label - Texte du déclencheur.
 * @attr {string} accessible-label - Nom du bouton pour les lecteurs d'écran, quand le déclencheur est une image.
 * @attr {"Default"|"Variant2"} property-1 - Variante Figma du menu. Variant2 = ouvert.
 * @attr {"Default"|"Variant2"|"Variant3"} click - Variante Figma du déclencheur, pour la documentation (Variant2 = survol, Variant3 = ouvert). Calculée automatiquement à l'usage.
 *
 * @slot label - Contenu du déclencheur à la place du texte (ex. un drapeau pour le choix de langue). Donner alors `accessible-label`.
 * @slot - Les liens du menu (`<ds-nav-link>`).
 *
 * @csspart trigger - Le bouton déclencheur.
 * @csspart panel - Le panneau blanc.
 *
 * @fires toggle - À l'ouverture et à la fermeture. `detail: { open }`.
 */
export class DsNavMenu extends HTMLElement {
  static observedAttributes = ['label', 'accessible-label', 'property-1'];
  static #count = 0;

  constructor() {
    super();
    const id = `ds-nav-menu-panel-${++DsNavMenu.#count}`;
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${DsNavMenu.styles}</style>
      <button part="trigger" type="button" aria-expanded="false" aria-controls="${id}">
        <span class="label"><slot name="label"><span class="text"></span></slot></span><span class="chevron" aria-hidden="true">${chevron}</span>
      </button>
      <div part="panel" id="${id}" hidden><slot></slot></div>`;
    this._trigger = root.querySelector('button');
    this._label = root.querySelector('.text');
    this._panel = root.querySelector('[part="panel"]');

    this._trigger.addEventListener('click', () => this.toggle());
    this.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.open) {
        this.toggle(false);
        this._trigger.focus();
      }
    });
    this._onDocClick = (e) => {
      if (this.open && !e.composedPath().includes(this)) this.toggle(false);
    };
  }

  connectedCallback() {
    if (!this.hasAttribute('property-1')) this.setAttribute('property-1', 'Default');
    document.addEventListener('click', this._onDocClick);
    this._sync();
  }

  disconnectedCallback() {
    document.removeEventListener('click', this._onDocClick);
  }

  attributeChangedCallback() {
    this._sync();
  }

  get open() {
    return this.getAttribute('property-1') === 'Variant2';
  }

  /** Ouvre, ferme ou inverse l'état du menu. */
  toggle(force = !this.open) {
    this.setAttribute('property-1', force ? 'Variant2' : 'Default');
    this.dispatchEvent(new CustomEvent('toggle', { bubbles: true, composed: true, detail: { open: force } }));
  }

  _sync() {
    if (!this._trigger) return;
    this._label.textContent = this.getAttribute('label') ?? '';
    const name = this.getAttribute('accessible-label');
    if (name) this._trigger.setAttribute('aria-label', name);
    else this._trigger.removeAttribute('aria-label');
    this._trigger.setAttribute('aria-expanded', String(this.open));
    this._panel.hidden = !this.open;
    // Le déclencheur suit l'ouverture (Variant3) ; on ne touche pas à une variante forcée menu fermé.
    if (this.open) this.setAttribute('click', 'Variant3');
    else if (this._wasOpen) this.setAttribute('click', 'Default');
    this._wasOpen = this.open;
  }

  static styles = /* css */ `
    :host { position: relative; display: inline-block; font-family: var(--nav-menu-font-family); }

    [part="trigger"] {
      all: unset;
      display: inline-flex;
      align-items: center;
      gap: var(--nav-menu-trigger-gap);
      padding: var(--nav-menu-trigger-padding);
      color: var(--nav-menu-trigger-text);
      font-size: var(--nav-menu-trigger-size);
      line-height: var(--nav-menu-trigger-line-height);
      font-weight: var(--nav-menu-trigger-weight);
      white-space: nowrap;
      cursor: pointer;
    }
    .chevron, .chevron svg { display: block; }
    .label { display: flex; }
    ::slotted([slot="label"]) { display: block; }

    /* Variant2 du déclencheur = survol : souligné */
    :host([click="Variant2"]) .label,
    [part="trigger"]:hover .label { text-decoration: underline; }

    /* Variant3 du déclencheur = ouvert : gras, chevron vers le haut */
    :host([click="Variant3"]) [part="trigger"] { font-weight: var(--nav-menu-trigger-weight-open); }
    :host([click="Variant3"]) .label { text-decoration: none; }
    :host([click="Variant3"]) .chevron { transform: scaleY(-1); }

    [part="trigger"]:focus-visible { outline: medium solid var(--nav-menu-focus-ring); }

    [part="panel"] {
      position: absolute;
      z-index: 1;
      inset-inline-start: 0;
      inset-block-start: calc(100% + var(--nav-menu-panel-offset));
      display: flex;
      flex-direction: column;
      gap: var(--nav-menu-panel-gap);
      padding-block: var(--nav-menu-panel-padding-block);
      padding-inline: var(--nav-menu-panel-padding-inline);
      border-radius: var(--nav-menu-panel-radius);
      background: var(--nav-menu-panel-bg);
      box-sizing: border-box;
      min-inline-size: 100%;
      inline-size: max-content;
    }
    [part="panel"][hidden] { display: none; }
  `;
}

if (!customElements.get('ds-nav-menu')) customElements.define('ds-nav-menu', DsNavMenu);
