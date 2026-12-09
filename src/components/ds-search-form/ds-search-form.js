import '../ds-input/ds-input.js';
import '../ds-radio/ds-radio.js';
import '../ds-filters/ds-filters.js';
import '../ds-range/ds-range.js';
import '../ds-button/ds-button.js';
import swap from '../../assets/icons/swap.svg?raw';

/**
 * Formulaire de recherche (vol, voiture, hôtel). Composant Figma : `réservation_recherche` (121:3730).
 *
 * La propriété Figma `réservation` devient l'attribut `réservation`, avec les mêmes valeurs.
 * Les variantes correspondent à des choix de l'utilisateur : cliquer « Aller simple » passe
 * de `avion_a/r` à `avion_aller simple` ; cocher « Je rends la voiture dans une ville différente »
 * passe de `voiture_1` à `voiture_2`. Les valeurs saisies sont conservées.
 *
 * Les textes sont ceux de Figma (coquilles corrigées, voir DECISIONS-MANQUANTES).
 *
 * @element ds-search-form
 * @summary Formulaire de recherche de vols, de voitures ou d'hôtels.
 *
 * @attr {"avion_a/r"|"avion_aller simple"|"voiture_1"|"voiture_2"|"hotel"} réservation - Variante Figma.
 *
 * @csspart form - Le formulaire (fond jaune).
 *
 * @fires search - Au clic sur « Chercher… ». `detail: { réservation, valeurs }` (valeurs = { nom: valeur }).
 */
export class DsSearchForm extends HTMLElement {
  static observedAttributes = ['réservation'];

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.addEventListener('change', (e) => this._onChange(e));
    this.shadowRoot.addEventListener('click', (e) => this._onClick(e));
  }

  connectedCallback() {
    if (!this.hasAttribute('réservation')) this.setAttribute('réservation', 'avion_a/r');
    else this._render();
  }

  attributeChangedCallback(_n, ancienne, nouvelle) {
    if (ancienne !== nouvelle) this._render();
  }

  /** Valeurs actuelles de tous les champs : { nom: valeur }. */
  get values() {
    const out = {};
    for (const f of this.shadowRoot.querySelectorAll('ds-input[name]')) out[f.getAttribute('name')] = f.value;
    for (const r of this.shadowRoot.querySelectorAll('ds-radio[toggle][name]')) out[r.getAttribute('name')] = r.checked;
    return out;
  }

  _render() {
    const avant = this.shadowRoot.querySelector('form') ? this.values : {};
    const v = this.getAttribute('réservation');
    this.shadowRoot.innerHTML = `<style>${DsSearchForm.styles}</style><form part="form" novalidate>${DsSearchForm.#variante(v)}</form>`;
    for (const [nom, val] of Object.entries(avant)) {
      const f = this.shadowRoot.querySelector(`ds-input[name="${nom}"]`);
      if (f && typeof val === 'string') f.setAttribute('value', val);
    }
  }

  _onChange(e) {
    const r = e.target;
    if (r.tagName !== 'DS-RADIO') return;
    if (r.getAttribute('name') === 'trajet') this.setAttribute('réservation', r.getAttribute('value'));
    if (r.getAttribute('name') === 'ville-differente') this.setAttribute('réservation', r.checked ? 'voiture_2' : 'voiture_1');
  }

  _onClick(e) {
    const path = e.composedPath();
    if (path.some((n) => n.classList?.contains('swap'))) {
      e.preventDefault();
      for (const row of this.shadowRoot.querySelectorAll('.route .cols')) {
        const [a, b] = row.querySelectorAll('ds-input');
        if (a && b) [a.value, b.value] = [b.value, a.value];
      }
      return;
    }
    const bouton = path.find((n) => n.tagName === 'DS-BUTTON');
    if (bouton?.classList.contains('submit')) {
      this.dispatchEvent(new CustomEvent('search', { bubbles: true, composed: true, detail: { réservation: this.getAttribute('réservation'), valeurs: this.values } }));
    }
  }

  // ---------- Gabarits (textes Figma) ----------

  static #champ(nom, label, taille) {
    return `<ds-input name="${nom}" label="${label}" taille="${taille}"></ds-input>`;
  }

  static #paire(a, b) {
    return `<div class="pair">${DsSearchForm.#champ(...a, 'small')}${DsSearchForm.#champ(...b, 'small')}</div>`;
  }

  static #filtres() {
    return `<ds-filters>
      <div role="group" aria-labelledby="f-prix"><p id="f-prix">Gamme de prix</p>
        <ds-range accessible-label="Gamme de prix" min="10" max="10000" step="10" value="10" format="euro"></ds-range></div>
      <div role="group" aria-labelledby="f-heures"><p id="f-heures">Heures</p>
        <ds-range label="Départ" double min="0" max="1439" step="5" value="0" value-end="1439" format="heure"></ds-range>
        <ds-range label="Arrivée" double min="0" max="1439" step="5" value="0" value-end="1439" format="heure"></ds-range></div>
    </ds-filters>`;
  }

  static #bouton(texte) {
    return `<ds-button class="submit" variant="secondary" size="large">${texte}</ds-button>`;
  }

  static #variante(v) {
    const C = DsSearchForm;
    const swapBtn = `<button type="button" class="swap" aria-label="Inverser départ et arrivée">${swap}</button>`;

    if (v === 'avion_a/r' || v === 'avion_aller simple') {
      const ar = v === 'avion_a/r';
      return `
        <div class="choices" role="radiogroup" aria-label="Type de trajet">
          <ds-radio name="trajet" value="avion_a/r" état="${ar ? 'sélectionné' : 'Default'}">Aller - retour</ds-radio>
          <ds-radio name="trajet" value="avion_aller simple" état="${ar ? 'Default' : 'sélectionné'}">Aller simple</ds-radio>
        </div>
        <div class="fields">
          <div class="route">
            <div class="cols">${C.#champ('depart', 'Départ', 'base')}${C.#champ('arrivee', 'Arrivée', 'base')}</div>
            ${ar ? `<div class="cols">${C.#champ('depart-retour', 'Départ', 'base')}${C.#champ('arrivee-retour', 'Arrivée', 'base')}</div>` : ''}
            ${swapBtn}
          </div>
          <div class="cols">
            ${C.#paire(['date-depart', 'Date de départ'], ['date-retour', 'Date de retour'])}
            <div class="travellers">
              ${C.#champ('voyageurs', 'Qui voyage', 'xsmall')}
              <ds-radio toggle name="pmr" class="multiline">Je suis une personne<br />à mobilité réduite</ds-radio>
              ${C.#filtres()}
            </div>
          </div>
        </div>
        ${C.#bouton('Chercher des vols qui correspondent')}`;
    }

    if (v === 'voiture_1' || v === 'voiture_2') {
      const diff = v === 'voiture_2';
      return `
        <div class="choices">
          <ds-radio toggle name="ville-differente" état="${diff ? 'sélectionné' : 'Default'}">Je rends la voiture dans une ville différente de celle où je suis allé la chercher</ds-radio>
          <ds-radio toggle name="conducteur-30-65" état="sélectionné">Le conducteur a entre 30 et 65 ans</ds-radio>
        </div>
        <div class="fields">
          ${diff
            ? `<div class="cols">${C.#champ('lieu-retrait', 'Il me faut une voiture au départ de', 'base')}${C.#champ('lieu-retour', 'Il me faut une voiture au départ de', 'base')}</div>`
            : C.#champ('lieu-retrait', 'Il me faut une voiture au départ de', 'large')}
          <div class="cols">
            ${C.#paire(['date-retrait', 'Date de retrait'], ['heure-retrait', 'Heure de retrait'])}
            ${C.#paire(['date-retour', 'Date de retour'], ['heure-retour', 'Heure de retour'])}
          </div>
          ${C.#filtres()}
        </div>
        ${C.#bouton('Chercher des voitures qui correspondent')}`;
    }

    // hotel
    return `
      <div class="fields">
        ${C.#champ('destination', 'Destination', 'large')}
        <div class="cols">
          ${C.#paire(['date-retrait', 'Date de retrait'], ['heure-retrait', 'Heure de retrait'])}
          ${C.#paire(['client', 'Client'], ['type-chambre', 'Type de chambre'])}
        </div>
        ${C.#filtres()}
      </div>
      ${C.#bouton('Chercher des hôtels qui correspondent')}`;
  }

  static styles = /* css */ `
    :host { display: block; }

    [part="form"] {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: var(--search-form-gap);
      padding: var(--search-form-padding);
      border-radius: var(--search-form-radius);
      background: var(--search-form-bg);
    }

    .choices {
      display: flex;
      flex-wrap: wrap;
      gap: var(--search-form-choice-gap);
      padding-block: var(--search-form-choice-padding-block);
      padding-inline: var(--search-form-choice-padding-inline);
    }
    .choices ds-radio, ds-radio.multiline { --radio-height: var(--search-form-choice-height); }
    ds-radio.multiline { block-size: auto; white-space: normal; }

    .fields {
      display: flex;
      flex-direction: column;
      gap: var(--search-form-gap);
      padding-inline-start: var(--search-form-fields-inset);
    }
    .route { position: relative; display: flex; flex-direction: column; gap: var(--search-form-gap); }
    .cols { display: grid; grid-template-columns: 1fr 1fr; column-gap: var(--search-form-column-gap); }
    .pair { display: grid; grid-template-columns: 1fr 1fr; column-gap: var(--search-form-pair-gap); }
    .travellers { display: grid; grid-template-columns: 1fr auto 2fr; align-items: center; column-gap: var(--search-form-pair-gap); }
    .travellers ds-filters { margin-inline-start: calc(var(--search-form-column-gap) - var(--search-form-pair-gap)); }

    /* Bouton d'inversion : cercle gris clair entouré d'un anneau jaune, au centre des deux colonnes */
    .swap {
      all: unset;
      position: absolute;
      inset-inline-start: 50%;
      inset-block-start: 50%;
      transform: translate(-50%, -50%);
      box-sizing: content-box;
      display: grid;
      place-items: center;
      inline-size: var(--search-form-swap-size);
      block-size: var(--search-form-swap-size);
      border: var(--search-form-swap-ring-width) solid var(--search-form-swap-ring);
      border-radius: var(--shape-corner-full);
      background: var(--search-form-swap-bg);
      color: var(--search-form-swap-icon);
      cursor: pointer;
      overflow: hidden;
    }
    .swap svg { display: block; inline-size: 100%; }
    .swap:focus-visible { outline: medium solid var(--search-form-swap-focus-ring); }

    ds-button.submit { align-self: center; }
  `;
}

if (!customElements.get('ds-search-form')) customElements.define('ds-search-form', DsSearchForm);
