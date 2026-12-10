import '../ds-search-form/ds-search-form.js';
import avion from '../../assets/icons/avion.svg?raw';
import voiture from '../../assets/icons/voiture.svg?raw';
import hotel from '../../assets/icons/hotel.svg?raw';

/** Variante Figma de `reservation` → onglet, et → variante de `ds-search-form`. */
const VARIANTES = {
  vol_aller_simple: { onglet: 'vol', formulaire: 'avion_aller simple' },
  'vol_a/r': { onglet: 'vol', formulaire: 'avion_a/r' },
  voiture_01: { onglet: 'voiture', formulaire: 'voiture_1' },
  voiture_02: { onglet: 'voiture', formulaire: 'voiture_2' },
  hotel: { onglet: 'hotel', formulaire: 'hotel' },
};
const ONGLETS = [
  { id: 'vol', libelle: 'Réserver un vol', icone: avion, defaut: 'vol_aller_simple' },
  { id: 'voiture', libelle: 'Louer une voiture', icone: voiture, defaut: 'voiture_01' },
  { id: 'hotel', libelle: 'Réserver un hôtel', icone: hotel, defaut: 'hotel' },
];

/**
 * Bloc de réservation : onglets Vol / Voiture / Hôtel et formulaire de recherche.
 * Composant Figma : `reservation` (149:5639).
 *
 * La propriété Figma `reservation` devient l'attribut `reservation`, avec les mêmes valeurs.
 * Elle reste synchronisée avec le formulaire intérieur : choisir « Aller - retour » dans le
 * formulaire passe `reservation` à `vol_a/r`, etc. Motif ARIA « tabs » : flèches gauche / droite,
 * Début / Fin.
 *
 * @element ds-booking
 * @summary Onglets de réservation et formulaire de recherche.
 *
 * @attr {"vol_aller_simple"|"vol_a/r"|"voiture_01"|"voiture_02"|"hotel"} reservation - Variante Figma.
 *
 * @csspart booking - Le bloc bleu.
 * @csspart tabs - La rangée d'onglets.
 * @csspart tab - Un onglet.
 * @csspart panel - La zone du formulaire.
 *
 * @fires search - Relayé depuis le formulaire. `detail: { réservation, valeurs }`.
 */
export class DsBooking extends HTMLElement {
  static observedAttributes = ['reservation'];
  static #count = 0;

  constructor() {
    super();
    const uid = `ds-booking-${++DsBooking.#count}`;
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${DsBooking.styles}</style>
      <section part="booking">
        <div part="tabs" role="tablist" aria-label="Type de réservation">
          ${ONGLETS.map(
            (o) => `<button part="tab" role="tab" type="button" id="${uid}-${o.id}" data-onglet="${o.id}" aria-controls="${uid}-panel">
              <span class="icon" aria-hidden="true">${o.icone}</span>${o.libelle}</button>`,
          ).join('')}
        </div>
        <div part="panel" role="tabpanel" id="${uid}-panel"><ds-search-form></ds-search-form></div>
      </section>`;
    this._tabs = [...root.querySelectorAll('[role="tab"]')];
    this._panel = root.querySelector('[role="tabpanel"]');
    this._form = root.querySelector('ds-search-form');

    for (const t of this._tabs) {
      t.addEventListener('click', () => this._choisir(t.dataset.onglet));
      t.addEventListener('keydown', (e) => this._onKey(e));
    }
    // Le formulaire change de variante (radios, options) → on met à jour `reservation`.
    new MutationObserver(() => {
      const f = this._form.getAttribute('réservation');
      const r = Object.keys(VARIANTES).find((k) => VARIANTES[k].formulaire === f);
      if (r && r !== this.getAttribute('reservation')) this.setAttribute('reservation', r);
    }).observe(this._form, { attributes: true, attributeFilter: ['réservation'] });
  }

  connectedCallback() {
    if (!this.hasAttribute('reservation')) this.setAttribute('reservation', 'vol_aller_simple');
    this._sync();
  }

  attributeChangedCallback() {
    this._sync();
  }

  _choisir(onglet) {
    const actuel = VARIANTES[this.getAttribute('reservation')]?.onglet;
    if (onglet !== actuel) this.setAttribute('reservation', ONGLETS.find((o) => o.id === onglet).defaut);
  }

  _onKey(e) {
    const i = this._tabs.indexOf(e.currentTarget);
    const n = this._tabs.length;
    const cible = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (cible === undefined) return;
    e.preventDefault();
    this._tabs[cible].focus();
    this._choisir(this._tabs[cible].dataset.onglet);
  }

  _sync() {
    if (!this._form) return;
    const v = VARIANTES[this.getAttribute('reservation')] ?? VARIANTES.vol_aller_simple;
    for (const t of this._tabs) {
      const actif = t.dataset.onglet === v.onglet;
      t.setAttribute('aria-selected', String(actif));
      t.tabIndex = actif ? 0 : -1;
      if (actif) this._panel.setAttribute('aria-labelledby', t.id);
    }
    if (this._form.getAttribute('réservation') !== v.formulaire) this._form.setAttribute('réservation', v.formulaire);
  }

  static styles = /* css */ `
    :host { display: block; }

    [part="booking"] {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: var(--booking-gap);
      padding-inline: var(--booking-padding-inline);
      padding-block-end: var(--booking-padding-bottom);
      border-radius: var(--booking-radius);
      background: var(--booking-bg);
    }

    [part="tabs"] { display: flex; gap: var(--booking-tabs-gap); padding-block: var(--booking-tabs-padding-block); }

    [part="tab"] {
      all: unset;
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      gap: var(--booking-tab-gap);
      padding-block: var(--booking-tab-padding-block);
      padding-inline: var(--booking-tab-padding-inline);
      border-radius: var(--booking-tab-radius);
      color: var(--booking-tab-text);
      font-family: var(--booking-tab-font-family);
      font-size: var(--booking-tab-size);
      font-weight: var(--booking-tab-weight);
      line-height: var(--booking-tab-line-height);
      white-space: nowrap;
      cursor: pointer;
    }
    [part="tab"][data-onglet="vol"] { gap: var(--booking-tab-gap-vol); }
    [part="tab"][aria-selected="true"] {
      color: var(--booking-tab-text-active);
      /* Soulignement dessiné à l'intérieur de l'onglet : n'ajoute pas de hauteur (72px comme Figma) */
      box-shadow: inset 0 calc(-1 * var(--booking-tab-underline-width)) 0 var(--booking-tab-underline);
      cursor: default;
    }
    [part="tab"]:focus-visible { outline: medium solid var(--booking-tab-focus-ring); }
    .icon, .icon svg { display: block; }
  `;
}

if (!customElements.get('ds-booking')) customElements.define('ds-booking', DsBooking);
