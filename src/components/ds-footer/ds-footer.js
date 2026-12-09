import logoGrand from '../../assets/logo-ryanair-grand.svg?raw';
import logoSymbole from '../../assets/logo-ryanair-symbole.svg?raw';
import chevrons from '../../assets/icons/chevrons-right.svg?raw';

/**
 * Pied de page. Dans Figma, ce n'est pas un composant mais le cadre `footer` (88:1968)
 * de la maquette ACCUEIL.
 *
 * Deux parties : le bandeau « application mobile » (bleu clair) et le pied sombre
 * (colonnes de liens, logo et réseaux sociaux entre deux traits, mentions, copyright).
 * Les deux logos sont intégrés, avec des couleurs reliées aux tokens.
 *
 * @element ds-footer
 * @summary Pied de page : bandeau application, liens, réseaux sociaux, mentions et copyright.
 *
 * @slot app-visual - Téléphone arrière (`<img>`), qui dépasse au-dessus du bandeau.
 * @slot app-visual-front - Téléphone avant (`<img>`), décalé vers la droite et vers le bas.
 * @slot app-title - Titre du bandeau (ex. `<h2>`).
 * @slot app-text - Texte du bandeau.
 * @slot app-link - Lien « Plus d'informations » (`<a>`) ; le chevron est ajouté par le composant.
 * @slot app-qr - QR code (SVG ou image).
 * @slot - Colonnes de liens (`<ds-footer-column>`).
 * @slot social - Liens vers les réseaux sociaux (`<a>` contenant une icône SVG en `currentColor`).
 * @slot legal - Liens des mentions légales (`<a>`).
 * @slot copyright - Texte du copyright.
 *
 * @csspart app - Le bandeau application.
 * @csspart dark - Le pied sombre.
 */
export class DsFooter extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `<style>${DsFooter.styles}</style>
      <footer>
        <section part="app">
          <div class="app-inner">
            <div class="visual"><slot name="app-visual"></slot><slot name="app-visual-front"></slot></div>
            <div class="app-text">
              <div class="app-heading"><slot name="app-title"></slot><slot name="app-text"></slot></div>
              <span class="app-link"><slot name="app-link"></slot><span class="chevrons" aria-hidden="true">${chevrons}</span></span>
            </div>
            <div class="qr"><slot name="app-qr"></slot></div>
          </div>
        </section>
        <div part="dark">
          <div class="columns"><slot></slot></div>
          <div class="band">
            <div class="band-inner">
              <span class="logo">${logoGrand}</span>
              <div class="social"><slot name="social"></slot></div>
            </div>
          </div>
          <nav class="legal" aria-label="Informations légales"><slot name="legal"></slot></nav>
          <p class="copyright"><span class="symbole">${logoSymbole}</span><slot name="copyright"></slot></p>
        </div>
      </footer>`;
  }

  static styles = /* css */ `
    :host {
      display: block;
      font-family: var(--footer-font-family);
      font-size: var(--footer-size);
      line-height: var(--footer-line-height);
      font-weight: var(--footer-weight);
    }
    svg { display: block; }
    .logo-symbole { fill: var(--footer-logo-symbol); }
    .logo-texte { fill: var(--footer-logo-text); }
    a, ::slotted(a) { color: inherit; text-decoration: none; }
    ::slotted(a:hover) { text-decoration: underline; }
    ::slotted(a:focus-visible) { outline: medium solid var(--footer-focus-ring); }

    /* ----- Bandeau application ----- */
    /* L'espace où dépassent les téléphones fait partie du pied de page (comme le cadre Figma) */
    footer { display: block; padding-block-start: var(--footer-app-visual-overflow); }
    [part="app"] {
      padding-block: var(--footer-app-padding-block);
      background: var(--footer-app-bg);
      color: var(--footer-app-text);
    }
    .app-inner { display: flex; justify-content: center; align-items: center; gap: var(--footer-app-gap); }
    /* Deux téléphones superposés qui dépassent au-dessus du bandeau, coupés à son bas (comme Figma) */
    .visual {
      position: relative;
      align-self: stretch;
      flex: none;
      inline-size: var(--footer-app-visual-width);
      margin-block-start: calc(-1 * (var(--footer-app-visual-overflow) + var(--footer-app-padding-block)));
      margin-block-end: calc(-1 * var(--footer-app-padding-block));
      overflow: hidden;
    }
    ::slotted([slot^="app-visual"]) { position: absolute; inset-block-start: 0; inset-inline-start: 0; display: block; inline-size: var(--footer-app-phone-width); }
    ::slotted([slot="app-visual-front"]) { inset-block-start: var(--footer-app-phone-offset-y); inset-inline-start: var(--footer-app-phone-offset-x); }
    .app-text { display: flex; flex-direction: column; gap: var(--footer-app-text-gap); inline-size: var(--footer-app-text-width); }
    .app-heading { display: flex; flex-direction: column; gap: var(--footer-app-title-gap); }
    ::slotted([slot="app-title"]) {
      margin: 0;
      font-size: var(--footer-app-title-size);
      line-height: var(--footer-app-title-line-height);
      font-weight: var(--footer-app-title-weight);
    }
    ::slotted([slot="app-text"]) { margin: 0; font-weight: var(--footer-weight-strong); text-transform: capitalize; }
    .app-link { display: inline-flex; align-items: center; gap: var(--footer-app-title-gap); }
    .qr { display: flex; }

    /* ----- Pied sombre ----- */
    [part="dark"] {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--footer-dark-gap);
      padding-block-start: calc(2 * var(--footer-dark-padding-top));
      background: var(--footer-dark-bg);
      color: var(--footer-dark-text);
    }
    .columns {
      display: grid;
      grid-template-columns: var(--footer-dark-column) var(--footer-dark-column) var(--footer-dark-column-wide);
      gap: calc(2 * var(--footer-dark-wide-gap));
      padding: var(--footer-dark-padding);
    }

    .band {
      align-self: stretch;
      display: flex;
      justify-content: center;
      padding-block: var(--footer-dark-padding);
      border-block: var(--footer-dark-rule-width) solid var(--footer-dark-rule);
    }
    .band-inner { display: flex; justify-content: space-between; align-items: center; inline-size: 100%; max-inline-size: var(--_columns-width, none); }
    .social { display: flex; align-items: center; gap: var(--footer-dark-social-gap); padding-inline: var(--footer-dark-social-gap); color: var(--footer-dark-social); }
    ::slotted([slot="social"]) { display: flex; color: inherit; }

    .legal { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--footer-dark-padding); padding: var(--footer-dark-padding); }
    ::slotted([slot="legal"]) { white-space: nowrap; }

    .copyright {
      display: flex;
      align-items: center;
      gap: var(--footer-dark-padding);
      margin: 0;
      padding: var(--footer-dark-copyright-padding);
      color: var(--footer-dark-copyright);
    }
  `;

  connectedCallback() {
    // La bande du logo s'aligne sur la largeur des colonnes, comme dans Figma.
    const cols = this.shadowRoot.querySelector('.columns');
    const band = this.shadowRoot.querySelector('.band-inner');
    this._ro = new ResizeObserver(() => band.style.setProperty('--_columns-width', `${cols.getBoundingClientRect().width}px`));
    this._ro.observe(cols);
  }

  disconnectedCallback() {
    this._ro?.disconnect();
  }
}

if (!customElements.get('ds-footer')) customElements.define('ds-footer', DsFooter);
