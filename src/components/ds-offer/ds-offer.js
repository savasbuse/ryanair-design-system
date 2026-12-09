/**
 * Ligne d'offre de destination (Agadir, Faro, Barcelone…). Composant Figma : `menu pays` (73:2257).
 *
 * Le composant Figma n'a ni propriété ni variante. Les colonnes ont des largeurs fixes
 * pour que les lignes empilées restent alignées.
 *
 * @element ds-offer
 * @summary Ligne d'offre : photo, ville, pays, badge, type de trajet et prix.
 *
 * @slot image - Photo de la destination (`<img>`), recadrée.
 * @slot city - Ville (ex. `<h3>`).
 * @slot country - Pays (ex. « (Maroc) »).
 * @slot badge - Badge (Figma : un `ds-button` « promo »).
 * @slot trip - Type de trajet (ex. « Aller-retour »).
 * @slot price - Prix (ex. « À partir de 30 EUR »).
 *
 * @csspart row - La ligne.
 * @csspart media - La zone photo.
 */
export class DsOffer extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `<style>${DsOffer.styles}</style>
      <div part="row">
        <div class="place">
          <div part="media"><slot name="image"></slot></div>
          <div class="names"><slot name="city"></slot><slot name="country"></slot></div>
        </div>
        <div class="badge"><slot name="badge"></slot></div>
        <div class="trip"><slot name="trip"></slot></div>
        <div class="price"><slot name="price"></slot></div>
      </div>`;
  }

  static styles = /* css */ `
    :host { display: block; }

    [part="row"] {
      box-sizing: border-box;
      display: flex;
      align-items: center;
      padding: var(--offer-padding);
      background: var(--offer-bg);
      color: var(--offer-text);
      font-family: var(--offer-font-family);
    }
    .place { display: flex; align-items: center; gap: var(--offer-media-gap); }
    [part="media"] {
      flex: none;
      inline-size: var(--offer-media-size);
      block-size: var(--offer-media-size);
      border-radius: var(--offer-media-radius);
      overflow: hidden;
    }
    ::slotted(img) { display: block; inline-size: 100%; block-size: 100%; object-fit: cover; }

    .names { display: flex; flex-direction: column; inline-size: var(--offer-col-place); }
    ::slotted([slot="city"]) {
      margin: 0;
      font-size: var(--offer-city-size);
      font-weight: var(--offer-city-weight);
      line-height: var(--offer-city-line-height);
    }
    ::slotted([slot="country"]) {
      margin: 0;
      font-size: var(--offer-country-size);
      font-weight: var(--offer-country-weight);
      line-height: var(--offer-country-line-height);
    }

    .badge { flex: none; display: flex; justify-content: center; inline-size: var(--offer-col-badge); }
    .trip {
      flex: none;
      inline-size: var(--offer-col-trip);
      font-size: var(--offer-trip-size);
      font-weight: var(--offer-trip-weight);
      line-height: var(--offer-trip-line-height);
    }
    .price {
      flex: 1;
      font-size: var(--offer-price-size);
      font-weight: var(--offer-price-weight);
      line-height: var(--offer-price-line-height);
    }
  `;
}

if (!customElements.get('ds-offer')) customElements.define('ds-offer', DsOffer);
