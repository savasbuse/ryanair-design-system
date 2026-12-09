/**
 * Lien de menu (entrées des menus « Suppléments de voyage », « Explorer nos offres »…).
 * Composant Figma : `texte menu burger` (116:3053).
 *
 * « Property 1 » devient l'attribut `property-1`. `Variant2` (souligné, plus grand) est
 * interprété comme l'état survolé : il s'applique aussi au survol réel et au focus clavier.
 *
 * @element ds-nav-link
 * @summary Lien texte de navigation.
 *
 * @attr {"Default"|"Variant2"} property-1 - Variante Figma. Variant2 = survolé.
 * @attr {string} href - Adresse du lien.
 *
 * @slot - Texte du lien.
 *
 * @csspart link - Le `<a>` natif.
 */
export class DsNavLink extends HTMLElement {
  static observedAttributes = ['href'];

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open', delegatesFocus: true });
    root.innerHTML = `<style>${DsNavLink.styles}</style><a part="link"><slot></slot></a>`;
    this._a = root.querySelector('a');
  }

  connectedCallback() {
    if (!this.hasAttribute('property-1')) this.setAttribute('property-1', 'Default');
    this._sync();
  }

  attributeChangedCallback() {
    this._sync();
  }

  _sync() {
    const href = this.getAttribute('href');
    if (href) this._a.setAttribute('href', href);
    else this._a.removeAttribute('href');
  }

  static styles = /* css */ `
    :host { display: inline-block; }
    a {
      color: var(--nav-link-text);
      font-family: var(--nav-link-font-family);
      font-size: var(--nav-link-size);
      line-height: var(--nav-link-line-height);
      font-weight: var(--nav-link-weight);
      text-decoration: none;
      white-space: nowrap;
    }
    /* Variant2 = survol (forcé, réel, ou focus clavier) */
    :host([property-1="Variant2"]) a,
    a:hover,
    a:focus-visible {
      color: var(--nav-link-text-hover);
      font-size: var(--nav-link-size-hover);
      line-height: var(--nav-link-line-height-hover);
      text-decoration: underline;
    }
    a:focus-visible { outline: medium solid var(--nav-link-focus-ring); }
  `;
}

if (!customElements.get('ds-nav-link')) customElements.define('ds-nav-link', DsNavLink);
