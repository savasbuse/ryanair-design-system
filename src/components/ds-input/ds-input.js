/**
 * Champ de saisie avec libellé intégré (ex. « Départ », « Date de retour »).
 * Composant Figma : `espace_à_remplir` (121:3241).
 *
 * Le champ prend toute la largeur de son conteneur. `taille` (Figma) est reflété en
 * attribut : c'est la mise en page (ex. ds-booking) qui donne la largeur correspondante.
 * Le champ participe aux formulaires (`<form>`) comme un `<input>` natif.
 *
 * @element ds-input
 * @summary Champ de saisie : libellé en haut, valeur en dessous.
 *
 * @attr {"large"|"base"|"small"|"xsmall"} taille - Taille Figma (largeur dans la grille de réservation).
 * @attr {string} label - Libellé affiché dans le champ.
 * @attr {string} name - Nom du champ dans le formulaire.
 * @attr {string} value - Valeur.
 * @attr {string} type - Type de l'input natif (text, date…). Défaut : text.
 * @attr {string} placeholder - Texte indicatif.
 * @attr {boolean} disabled - Désactive le champ.
 *
 * @csspart field - Le conteneur (fond blanc arrondi).
 * @csspart label - Le libellé.
 * @csspart input - L'`<input>` natif.
 *
 * @fires input - À chaque frappe (natif).
 * @fires change - À la validation (natif).
 */
export class DsInput extends HTMLElement {
  static formAssociated = true;
  static observedAttributes = ['label', 'value', 'type', 'placeholder', 'disabled', 'name'];

  constructor() {
    super();
    this._internals = this.attachInternals?.();
    const root = this.attachShadow({ mode: 'open', delegatesFocus: true });
    root.innerHTML = `<style>${DsInput.styles}</style>
      <label part="field">
        <span part="label"></span>
        <input part="input" />
      </label>`;
    this._label = root.querySelector('[part="label"]');
    this._input = root.querySelector('input');
    this._input.addEventListener('input', () => this._internals?.setFormValue(this._input.value));
    this._input.addEventListener('change', () => this.dispatchEvent(new Event('change', { bubbles: true, composed: true })));
  }

  connectedCallback() {
    if (!this.hasAttribute('taille')) this.setAttribute('taille', 'large');
    this._sync();
  }

  attributeChangedCallback(name) {
    if (name === 'value' && this._input) this._input.value = this.getAttribute('value') ?? '';
    this._sync();
  }

  get value() {
    return this._input.value;
  }
  set value(v) {
    this._input.value = v;
    this._internals?.setFormValue(v);
  }

  _sync() {
    if (!this._input) return;
    this._label.textContent = this.getAttribute('label') ?? '';
    this._input.type = this.getAttribute('type') ?? 'text';
    this._input.placeholder = this.getAttribute('placeholder') ?? '';
    this._input.name = this.getAttribute('name') ?? '';
    this._input.disabled = this.hasAttribute('disabled');
    this._internals?.setFormValue(this._input.value);
  }

  static styles = /* css */ `
    :host { display: block; }

    [part="field"] {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      inline-size: 100%;
      block-size: var(--input-height);
      padding-block-start: var(--input-padding-top);
      padding-inline-start: var(--input-padding-inline-start);
      border-radius: var(--input-radius);
      background: var(--input-surface);
      font-family: var(--input-font-family);
      font-size: var(--input-font-size);
      font-weight: var(--input-font-weight);
      line-height: var(--input-line-height);
      cursor: text;
    }
    [part="label"] { color: var(--input-label-inline); white-space: nowrap; }

    input {
      all: unset;
      flex: 1;
      min-inline-size: 0;
      color: var(--input-text);
      font-family: var(--input-font-family);
      font-size: var(--input-font-size);
      font-weight: var(--input-font-weight);
      line-height: var(--input-line-height);
    }
    input::placeholder { color: var(--input-placeholder); }

    /* Focus : couleur Figma input/border/focus ; épaisseur non définie dans Figma → valeur par défaut du navigateur */
    [part="field"]:focus-within { outline: medium solid var(--input-border-focus); }

    /* Désactivé : absent des variantes Figma ; fond = variable Figma input/disabled/bg */
    :host([disabled]) [part="field"] { background: var(--input-disabled-bg); cursor: default; }
  `;
}

if (!customElements.get('ds-input')) customElements.define('ds-input', DsInput);
