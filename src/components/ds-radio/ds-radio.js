/**
 * Choix exclusif (ex. « Aller - retour » / « Aller simple »). Composant Figma : `bouton` (121:3171).
 *
 * Les `ds-radio` qui partagent le même `name` forment un groupe : en sélectionner un
 * désélectionne les autres. Clavier : Tab entre dans le groupe, flèches pour changer,
 * Espace pour sélectionner (motif ARIA « radio group »).
 *
 * @element ds-radio
 * @summary Bouton radio : un cercle et un libellé.
 *
 * @attr {"Default"|"sélectionné"} état - État Figma. `sélectionné` = coché.
 * @attr {string} name - Nom du groupe.
 * @attr {string} value - Valeur transmise dans l'événement `change`.
 * @attr {boolean} toggle - Option indépendante (case à cocher) : même dessin Figma, mais rôle `checkbox` ; un clic coche ou décoche.
 *
 * @slot - Libellé.
 *
 * @csspart indicator - Le cercle.
 * @csspart label - Le libellé.
 *
 * @fires change - Quand ce radio devient sélectionné (ou, en mode `toggle`, coché / décoché). `detail: { name, value, checked }`.
 */
export class DsRadio extends HTMLElement {
  static observedAttributes = ['état'];

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${DsRadio.styles}</style><span part="indicator"></span><span part="label"><slot></slot></span>`;
    this.addEventListener('click', () => this.select());
    this.addEventListener('keydown', (e) => this._onKey(e));
  }

  connectedCallback() {
    this.setAttribute('role', this.hasAttribute('toggle') ? 'checkbox' : 'radio');
    if (!this.hasAttribute('état')) this.setAttribute('état', 'Default');
    this._sync();
    this._updateTabIndex();
  }

  attributeChangedCallback() {
    this._sync();
  }

  get checked() {
    return this.getAttribute('état') === 'sélectionné';
  }

  /** Sélectionne ce radio et désélectionne les autres du groupe. */
  select() {
    if (this.hasAttribute('toggle')) {
      this.setAttribute('état', this.checked ? 'Default' : 'sélectionné');
      this._emitChange();
      return;
    }
    if (this.checked) return;
    for (const r of this._group()) if (r !== this) r.setAttribute('état', 'Default');
    this.setAttribute('état', 'sélectionné');
    this._updateTabIndex();
    this._emitChange();
  }

  _emitChange() {
    this.dispatchEvent(new CustomEvent('change', { bubbles: true, composed: true, detail: { name: this.getAttribute('name'), value: this.getAttribute('value'), checked: this.checked } }));
  }

  _group() {
    const name = this.getAttribute('name');
    if (!name || this.hasAttribute('toggle')) return [this];
    return [...this.getRootNode().querySelectorAll(`ds-radio[name="${CSS.escape(name)}"]`)];
  }

  _sync() {
    this.setAttribute('aria-checked', String(this.checked));
  }

  /** Tabulation « itinérante » : seul le radio coché (ou le premier) reçoit le focus par Tab. */
  _updateTabIndex() {
    const group = this._group();
    const focusable = group.find((r) => r.checked) ?? group[0];
    for (const r of group) r.tabIndex = r === focusable ? 0 : -1;
  }

  _onKey(e) {
    if (this.hasAttribute('toggle')) {
      if (e.key === ' ') {
        e.preventDefault();
        this.select();
      }
      return;
    }
    const group = this._group();
    const i = group.indexOf(this);
    let next = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = group[(i + 1) % group.length];
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = group[(i - 1 + group.length) % group.length];
    else if (e.key === ' ') {
      e.preventDefault();
      this.select();
      return;
    }
    if (next) {
      e.preventDefault();
      next.select();
      next.focus();
    }
  }

  static styles = /* css */ `
    :host {
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      gap: var(--radio-gap);
      block-size: var(--radio-height);
      padding-inline: var(--radio-padding-inline);
      color: var(--radio-text);
      font-family: var(--radio-font-family);
      font-size: var(--radio-font-size);
      font-weight: var(--radio-font-weight);
      line-height: var(--radio-line-height);
      white-space: nowrap;
      cursor: pointer;
      user-select: none;
    }
    :host(:focus-visible) { outline: medium solid var(--radio-focus-ring); }

    [part="indicator"] {
      box-sizing: border-box;
      flex: none;
      inline-size: var(--radio-indicator-size);
      block-size: var(--radio-indicator-size);
      border: var(--radio-indicator-border-width) solid var(--radio-indicator-border);
      border-radius: var(--shape-corner-full);
    }
    :host([état="sélectionné"]) [part="indicator"] { background: var(--radio-indicator-fill-checked); }
  `;
}

if (!customElements.get('ds-radio')) customElements.define('ds-radio', DsRadio);
