import '../ds-button/ds-button.js';

/**
 * Carte de mise en avant (Carte Cadeau, Location Auto, Hôtels…). Composant Figma : `Card` (145:2585).
 *
 * La propriété Figma « Property 1 » devient l'attribut `property-1` (les espaces sont
 * interdits dans un nom d'attribut). `Variant2` est l'apparence survolée : elle s'applique
 * aussi au survol réel et quand le focus clavier est dans la carte.
 *
 * La carte prend la largeur et la hauteur de son conteneur.
 *
 * @element ds-card
 * @summary Carte : image, titre, accroche, texte, lien et bouton d'action.
 *
 * @attr {"Default"|"Variant2"} property-1 - Variante Figma. `Variant2` = survolée.
 *
 * @slot image - Image du haut (`<img>`), recadrée pour remplir la zone.
 * @slot title - Titre (ex. `<h3>`), style Subtitle.
 * @slot subtitle - Accroche en gras.
 * @slot - Texte de description.
 * @slot link - Lien souligné (ex. « À partir de 25€ »).
 * @slot action - Bouton d'action (`<ds-button size="small">`).
 *
 * @csspart card - Le conteneur.
 * @csspart media - La zone image.
 * @csspart content - La zone de texte.
 */
export class DsCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `<style>${DsCard.styles}</style>
      <article part="card">
        <div part="media"><slot name="image"></slot></div>
        <div part="content">
          <div class="heading"><slot name="title"></slot><slot name="subtitle"></slot></div>
          <div class="description"><slot></slot></div>
          <div class="footer"><slot name="link"></slot><slot name="action"></slot></div>
        </div>
      </article>`;
  }

  connectedCallback() {
    if (!this.hasAttribute('property-1')) this.setAttribute('property-1', 'Default');
  }

  static styles = /* css */ `
    :host { display: block; block-size: 100%; }

    [part="card"] {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      inline-size: 100%;
      block-size: 100%;
      border-radius: var(--card-radius);
      background: var(--card-bg);
      color: var(--card-text);
      font-family: var(--card-font-family);
      overflow: hidden;
    }
    /* Variant2 Figma = survol (réel, forcé, ou focus clavier à l'intérieur) */
    :host([property-1="Variant2"]) [part="card"],
    :host(:hover) [part="card"],
    :host(:focus-within) [part="card"] { background: var(--card-bg-hover); }
    :host([property-1="Variant2"]) ::slotted(ds-button),
    :host(:hover) ::slotted(ds-button),
    :host(:focus-within) ::slotted(ds-button) { --button-primary-text-primary: var(--card-action-text-hover); }

    [part="media"] { flex: none; block-size: var(--card-media-height); }
    ::slotted(img) { display: block; inline-size: 100%; block-size: 100%; object-fit: cover; }

    [part="content"] {
      box-sizing: border-box;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: var(--card-gap);
      padding: var(--card-padding);
    }
    .heading { display: flex; flex-direction: column; gap: var(--card-heading-gap); }
    ::slotted([slot="title"]) {
      margin: 0;
      font-family: var(--card-title-font-family);
      font-size: var(--card-title-size);
      font-weight: var(--card-title-weight);
      line-height: var(--card-title-line-height);
    }
    ::slotted([slot="subtitle"]) {
      margin: 0;
      font-size: var(--card-subtitle-size);
      font-weight: var(--card-subtitle-weight);
      line-height: var(--card-subtitle-line-height);
    }
    .description {
      font-size: var(--card-description-size);
      font-weight: var(--card-description-weight);
      line-height: var(--card-description-line-height);
    }
    .footer { display: flex; flex-direction: column; align-items: flex-start; gap: var(--card-footer-gap); }
    ::slotted([slot="link"]) {
      color: inherit;
      text-decoration: underline;
      font-size: var(--card-link-size);
      font-weight: var(--card-link-weight);
      line-height: var(--card-link-line-height);
    }
  `;
}

if (!customElements.get('ds-card')) customElements.define('ds-card', DsCard);
