/**
 * Page ACCUEIL (maquette Figma 63:1786), assemblée uniquement avec des composants ds-*
 * et des tokens de mise en page (src/pages/accueil.css).
 *
 * Utilisée par la story « Pages/ACCUEIL » et par la page publiée (index.html → src/main.js).
 * Aucun choix d'identité ici : l'identité dépend de la feuille build/<identité>.css chargée.
 */
import '../components/ds-header/ds-header.js';
import '../components/ds-nav-menu/ds-nav-menu.js';
import '../components/ds-nav-link/ds-nav-link.js';
import '../components/ds-button/ds-button.js';
import '../components/ds-booking/ds-booking.js';
import '../components/ds-tile/ds-tile.js';
import '../components/ds-card/ds-card.js';
import '../components/ds-offer/ds-offer.js';
import '../components/ds-footer/ds-footer.js';
import '../components/ds-footer-column/ds-footer-column.js';
import styles from './accueil.css?inline';

import drapeauFr from '../assets/drapeaux/fr.svg';
import briefcase from '../assets/icons/briefcase.svg?raw';
import info from '../assets/icons/info.svg?raw';
import carteCadeau from '../assets/cartes/carte-cadeau.png';
import locationAuto from '../assets/cartes/location-auto.png';
import hotels from '../assets/cartes/hotels.png';
import transfertPrive from '../assets/cartes/transfert-prive.png';
import agadir from '../assets/destinations/agadir.png';
import faro from '../assets/destinations/faro.png';
import barcelone from '../assets/destinations/barcelone.png';
import ibiza from '../assets/destinations/ibiza.png';
import tirana from '../assets/destinations/tirana.png';
import telephone1 from '../assets/app/telephone-1.png';
import telephone2 from '../assets/app/telephone-2.png';
import qr from '../assets/icons/qr-code.svg?raw';
import linkedin from '../assets/icons/linkedin.svg?raw';
import instagram from '../assets/icons/instagram.svg?raw';
import facebook from '../assets/icons/facebook.svg?raw';
import x from '../assets/icons/x.svg?raw';

// ---------- Contenus de la maquette Figma ----------

const SUPPLEMENTS = ['Essentiels de vol', 'Forfaits voyage', 'Location voiture', 'Recherche de séjour', 'Parking aéroport', 'Transferts privés', 'Bus et trains', 'Carte cadeau', 'Services à bord'];
const EXPLORER = ['Trouver un tarif', 'Guide de voyage', 'Destinations', 'Calendrier', 'Voyage en groupe', 'Témoignages', 'Travel Agent Direct'];

const CARTES = [
  { image: carteCadeau, alt: 'Main tenant une carte cadeau devant un avion', titre: 'Carte Cadeau', accroche: 'Offrez la liberté de voyager !', texte: 'Laissez vos proches choisir leur destination.', lien: 'À partir de 25€', action: 'Acheter Maintenant' },
  { image: locationAuto, alt: 'Voyageuse en voiture décapotable au bord de la mer', titre: 'Location Auto', accroche: 'Explorez en toute liberté !', texte: 'Les meilleurs prix du marché pour vous !', lien: 'Annulation gratuite', action: 'Voir les Voitures' },
  { image: hotels, alt: 'Chambre d’hôtel avec vue sur la mer', titre: 'Hôtels', accroche: 'Votre séjour commence ici !', texte: 'Trouvez l’hébergement idéal au meilleur prix.', lien: 'Moins de 99€', action: 'Réservez Maintenant' },
  { image: transfertPrive, alt: 'Chauffeur ouvrant la portière d’une voiture à l’aéroport', titre: 'Transfert Privé', accroche: 'Voyagez en toute tranquillité !', texte: 'Profitez d’un transfert entre l’aéroport et votre destination.', lien: 'Confort garanti', action: 'Réservez maintenant' },
];

const OFFRES = [
  { image: agadir, ville: 'Agadir', pays: '(Maroc)', prix: 'À partir de 30 EUR' },
  { image: faro, ville: 'Faro', pays: '(Portugal)', prix: 'À partir de 15 EUR' },
  { image: barcelone, ville: 'Barcelone', pays: '(Espagne)', prix: 'À partir de 45 EUR' },
  { image: ibiza, ville: 'Ibiza', pays: '(Espagne)', prix: 'À partir de 39 EUR' },
  { image: tirana, ville: 'Tirana', pays: '(Albanie)', prix: 'À partir de 30 EUR' },
  // Figma réutilise la photo d'Agadir pour Lisbonne (voir DECISIONS-MANQUANTES).
  { image: agadir, ville: 'Lisbonne', pays: '(Portugal)', prix: 'À partir de 25 EUR' },
];

const COLONNES = [
  ['Réservez et Gérez', ['Réserver un vol', 'Enregistrement / Gérer la réservation', 'Meilleures offres', 'Voyager avec des animaux', 'Carte-cadeau']],
  ['Ryanair', ['À propos de nous', 'Emplois', 'Relations avec les investisseurs', 'Voyage en groupe', 'Centre des médias']],
  ['Aide', ['Annulations et modifications de vol', 'Passagers en correspondance et transit', 'Centre d’appel et d’aide', 'Commentaire', 'Contact']],
];
const MENTIONS = ['Accessibilité', 'Confidentialité et cookies', 'Mentions légales', 'Droits des passagers', 'Modifier les paramètres des cookies', 'Droits des personnes concernées dans l’UE'];
const RESEAUX = [['LinkedIn', linkedin], ['Instagram', instagram], ['Facebook', facebook], ['X', x]];

const liens = (items) => items.map((l) => `<ds-nav-link href="#">${l}</ds-nav-link>`).join('');

// ---------- Gabarit ----------

export const ACCUEIL_HTML = /* html */ `
<div class="accueil">
  <ds-header>
    <ds-nav-menu slot="nav" label="Suppléments de voyage">${liens(SUPPLEMENTS)}</ds-nav-menu>
    <ds-nav-menu slot="nav" label="Explorer nos offres">${liens(EXPLORER)}</ds-nav-menu>
    <ds-nav-menu slot="lang" accessible-label="Langue : français">
      <img slot="label" src="${drapeauFr}" alt="" />
      <ds-nav-link href="#">Français</ds-nav-link>
    </ds-nav-menu>
    <ds-button slot="action" size="small">Me connecter</ds-button>
  </ds-header>

  <main class="contenu">
    <ds-booking reservation="vol_a/r"></ds-booking>

    <div class="tuiles">
      <ds-tile href="#"><span slot="icon" aria-hidden="true">${briefcase}</span>Mes réservations</ds-tile>
      <ds-tile href="#"><span slot="icon" aria-hidden="true">${info}</span>Infos trafic</ds-tile>
    </div>

    <div class="cartes">
      ${CARTES.map((c) => `
      <ds-card>
        <img slot="image" src="${c.image}" alt="${c.alt}" />
        <h2 slot="title">${c.titre}</h2>
        <p slot="subtitle">${c.accroche}</p>
        ${c.texte}
        <a slot="link" href="#">${c.lien}</a>
        <ds-button slot="action" size="small">${c.action}</ds-button>
      </ds-card>`).join('')}
    </div>

    <section class="offres" aria-labelledby="titre-offres">
      <h2 id="titre-offres" class="titre-section">Offres et destinations</h2>
      <div class="liste">
        ${OFFRES.map((o) => `
        <ds-offer>
          <img slot="image" src="${o.image}" alt="" />
          <h3 slot="city">${o.ville}</h3>
          <span slot="country">${o.pays}</span>
          <ds-button slot="badge">promo</ds-button>
          <span slot="trip">Aller-retour</span>
          <span slot="price">${o.prix}</span>
        </ds-offer>`).join('')}
        <div class="plus"><ds-button variant="secondary">Découvrir toutes les offres</ds-button></div>
      </div>
    </section>
  </main>

  <ds-footer>
    <img slot="app-visual" src="${telephone1}" alt="" />
    <img slot="app-visual-front" src="${telephone2}" alt="Écrans de l’application mobile Ryanair" />
    <h2 slot="app-title">Télécharger notre application mobile</h2>
    <p slot="app-text">Votre carte d’embarquement est à portée de main avec l’application mobile. Téléchargez l’application pour prendre des mesures rapides.</p>
    <a slot="app-link" href="#">Plus d’informations</a>
    <span slot="app-qr" role="img" aria-label="QR code de téléchargement de l’application">${qr}</span>
    ${COLONNES.map(([titre, items]) => `<ds-footer-column title="${titre}">${items.map((l) => `<a href="#">${l}</a>`).join('')}</ds-footer-column>`).join('')}
    ${RESEAUX.map(([nom, icone]) => `<a slot="social" href="#" aria-label="${nom}">${icone}</a>`).join('')}
    ${MENTIONS.map((m) => `<a slot="legal" href="#">${m}</a>`).join('')}
    <span slot="copyright">2026 © Ryanair DAC. Tous droits réservés.</span>
  </ds-footer>
</div>`;

export const ACCUEIL_CSS = styles;

/** Insère la page dans un conteneur (avec sa feuille de mise en page). */
export function monterAccueil(conteneur) {
  conteneur.innerHTML = `<style>${ACCUEIL_CSS}</style>${ACCUEIL_HTML}`;
  return conteneur;
}
