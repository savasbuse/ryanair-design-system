import logo from '../../assets/logo-ryanair.svg?raw';

/**
 * En-tête du site. Composant Figma : `header` (109:2426).
 *
 * Le logo est intégré (couleurs reliées aux tokens, pour suivre l'identité) ; on peut le
 * remplacer par le slot `logo`. Les séparateurs verticaux sont dessinés par le composant.
 *
 * @element ds-header
 * @summary Bandeau bleu : logo, menus, choix de langue et action de connexion.
 *
 * @slot logo - Remplace le logo intégré.
 * @slot nav - Menus de navigation (`<ds-nav-menu>`).
 * @slot lang - Choix de la langue (`<ds-nav-menu>` avec un drapeau).
 * @slot action - Action principale (`<ds-button size="small">Me connecter</ds-button>`).
 *
 * @csspart header - Le bandeau.
 * @csspart logo - La zone du logo.
 */
export class DsHeader extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `<style>${DsHeader.styles}</style>
      <header part="header">
        <div part="logo"><slot name="logo">${logo}</slot></div>
        <div class="end">
          <nav aria-label="Navigation principale"><slot name="nav"></slot></nav>
          <span class="separator" aria-hidden="true"></span>
          <slot name="lang"></slot>
          <span class="separator" aria-hidden="true"></span>
          <slot name="action"></slot>
        </div>
      </header>`;
  }

  static styles = /* css */ `
    :host { display: block; }

    [part="header"] {
      box-sizing: border-box;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      padding-block: var(--header-padding-block);
      border-radius: var(--header-radius);
      background: var(--header-bg);
    }
    [part="logo"] { display: flex; padding-inline: var(--header-padding-inline); }
    [part="logo"] svg { display: block; }
    .logo-symbole { fill: var(--header-logo-symbol); }
    .logo-texte { fill: var(--header-logo-text); }

    .end {
      display: flex;
      align-items: center;
      gap: var(--header-gap);
      padding-inline: var(--header-padding-inline);
    }
    nav { display: flex; gap: var(--header-gap); }
    .separator {
      align-self: stretch;
      min-block-size: var(--header-separator-height);
      border-inline-start: var(--header-separator-width) solid var(--header-separator);
    }
  `;
}

if (!customElements.get('ds-header')) customElements.define('ds-header', DsHeader);
