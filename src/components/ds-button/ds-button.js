/**
 * Bouton du design system. Composant Figma : `boutons_component` (13:7274).
 *
 * Les propriétés Figma deviennent des attributs, avec les mêmes noms et valeurs,
 * y compris `état="disabeled"` tel qu'écrit dans Figma.
 *
 * @element ds-button
 * @summary Bouton d'action : primary (jaune), secondary (bleu), tertiary (texte seul).
 *
 * @attr {"default"|"hover"|"disabeled"|"error"} état - État Figma. `hover` force l'apparence survolée (documentation) ; `disabeled` désactive le bouton.
 * @attr {"large"|"base"|"small"} size - Taille Figma.
 * @attr {"primary"|"secondary"|"tertiary"} variant - Variante Figma.
 * @attr {"button"|"submit"|"reset"} type - Type du bouton natif interne.
 *
 * @slot - Libellé du bouton.
 *
 * @csspart button - Le `<button>` natif interne.
 *
 * @fires click - Événement natif, bloqué quand `état="disabeled"`.
 */
export class DsButton extends HTMLElement {
  static observedAttributes = ['état', 'type'];

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open', delegatesFocus: true });
    root.innerHTML = `<style>${DsButton.styles}</style><button part="button" type="button"><slot></slot></button>`;
    this._button = root.querySelector('button');
  }

  connectedCallback() {
    if (!this.hasAttribute('size')) this.setAttribute('size', 'large');
    if (!this.hasAttribute('variant')) this.setAttribute('variant', 'primary');
    this._sync();
  }

  attributeChangedCallback() {
    this._sync();
  }

  _sync() {
    if (!this._button) return;
    const disabled = this.getAttribute('état') === 'disabeled';
    this._button.disabled = disabled;
    this._button.type = this.getAttribute('type') ?? 'button';
    if (disabled) this.setAttribute('aria-disabled', 'true');
    else this.removeAttribute('aria-disabled');
  }

  static styles = /* css */ `
    :host {
      display: inline-flex;
      vertical-align: middle;
      --_height: var(--button-height-large);
      --_radius: var(--button-radius-large);
      --_weight: var(--button-font-weight-large);
      --_bg: var(--button-primary-bg);
      --_bg-hover: var(--button-primary-bg-hover);
      --_bg-press: var(--button-primary-bg-press);
      --_text: var(--button-primary-text-primary);
      --_text-hover: var(--button-primary-text-hover);
    }
    :host([size="base"])  { --_height: var(--button-height-base);  --_radius: var(--button-radius-base);  --_weight: var(--button-font-weight-base); }
    :host([size="small"]) { --_height: var(--button-height-small); --_radius: var(--button-radius-small); --_weight: var(--button-font-weight-small); }

    :host([variant="secondary"]) {
      --_bg: var(--button-secondry-bg);
      --_bg-hover: var(--button-secondry-bg-hover);
      --_bg-press: var(--button-secondry-bg-press);
      --_text: var(--button-secondry-text);
      --_text-hover: var(--button-secondry-text-hover);
    }
    :host([variant="tertiary"]) {
      --_bg: transparent;
      --_bg-hover: transparent;
      --_bg-press: transparent;
      --_text: var(--button-tertiary-text);
      --_text-hover: var(--button-tertiary-text-hover);
    }

    button {
      all: unset;
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      block-size: var(--_height);
      padding-inline: var(--button-padding-inline);
      border-radius: var(--_radius);
      background: var(--_bg);
      color: var(--_text);
      font-family: var(--button-font-family);
      font-size: var(--button-font-size);
      line-height: var(--button-line-height);
      font-weight: var(--_weight);
      white-space: nowrap;
      cursor: pointer;
    }

    /* Survol : réel (:hover) ou forcé par l'attribut Figma état="hover" */
    button:hover,
    :host([état="hover"]) button { background: var(--_bg-hover); color: var(--_text-hover); }

    /* Pressé : absent des variantes Figma ; tokens *-bg-press de Figma (voir DECISIONS-MANQUANTES) */
    button:active { background: var(--_bg-press); }

    /* Focus clavier : couleur Figma button/focus/ring ; épaisseur non définie dans Figma → valeur par défaut du navigateur */
    button:focus-visible { outline: medium solid var(--button-focus-ring); }

    /* État error */
    :host([état="error"]) button { background: var(--button-primary-bg-error); color: var(--button-primary-text-error); }
    :host([état="error"][variant="secondary"]) button { background: var(--button-secondry-bg-error); color: var(--button-secondry-text-error); }
    :host([état="error"][variant="tertiary"]) button { background: transparent; color: var(--button-tertiary-text-error); }

    /* État disabeled (orthographe Figma) */
    :host([état="disabeled"]) { pointer-events: none; }
    :host([état="disabeled"]) button { cursor: default; background: var(--button-primary-bg-disabled); color: var(--button-primary-text-disabled); }
    :host([état="disabeled"][variant="secondary"]) button { background: var(--button-secondry-bg-disabled); color: var(--button-secondry-text-disabled); }
    :host([état="disabeled"][variant="tertiary"]) button { background: transparent; color: var(--button-tertiary-text-disabled); }
  `;
}

if (!customElements.get('ds-button')) customElements.define('ds-button', DsButton);
