export const SITE = {
  name: 'Ormodent Maroc',
  tagline: 'Au service de l’orthodontie',
  title: 'Ormodent Maroc, Distributeur exclusif de la marque ORMCO au Maroc',
  description:
    'Ormodent Maroc, distributeur exclusif de la marque ORMCO au Maroc depuis 1999 : brackets Damon, tubes, bagues, arcs et fils, ancrage VectorTAS, collage, formations et séminaires.',
};

export const CONTACT = {
  city: 'Rabat',
  street: 'N°43, Avenue Assanaoubar',
  district: 'Secteur 21 – Bloc 03, Hay Riad',
  zip: '10100 Rabat, Maroc',
  email: 'ormodent.ma@gmail.com',
  email2: 'contact@ormodentmaroc.com',
  tel: '05 37 71 71 97 / 59',
  telHref: 'tel:+212537717197',
  gsm: '06 61 37 39 90',
  gsmHref: 'tel:+212661373990',
  gsm2: '06 61 37 39 91',
  gsm2Href: 'tel:+212661373991',
  maps: 'https://www.google.com/maps/search/?api=1&query=43+Avenue+Assanaoubar+Hay+Riad+Rabat',
};

export const SOCIAL = [
  { name: 'Facebook', href: 'https://www.facebook.com/OrmodentMaroc' },
  { name: 'Instagram', href: 'https://www.instagram.com/ormodentmaroc/' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/ormodent/' },
];

/** The mega-menu: the seven product families of the current « Produits » page. */
export const PRODUCT_NAV = [
  { label: 'Brackets', href: '/nos-produits/#brackets', note: 'Damon Ultima™ · Clear2 · Symetri™' },
  { label: 'Tubes molaires', href: '/nos-produits/#tubes-molaires', note: 'Snaplink · Accent · Peerless' },
  { label: 'Bagues', href: '/nos-produits/#bagues', note: 'Washbon' },
  { label: 'Arcs et fils', href: '/nos-produits/#arcs-et-fils', note: 'SmartArch™ · Ni-Ti · TMA' },
  { label: 'Dispositifs intra / extra-oraux', href: '/nos-produits/#dispositifs', note: 'Élastomères · VectorTAS' },
  { label: 'Collage et scellement', href: '/nos-produits/#collage', note: 'Enlight · Grengloo · Blugloo' },
];

export const NAV = [
  { label: 'Accueil', href: '/' },
  { label: 'Qui sommes-nous', href: '/societe/' },
  { label: 'Produits', href: '/nos-produits/', children: PRODUCT_NAV },
  { label: 'Events', href: '/events/' },
  { label: 'Actualités', href: '/actualites/' },
];

/** Names that appear on the current site: Ormco, its systems, and the brands Ormodent offers. */
export const BRANDS = ['Ormco', 'Damon Ultima™', 'Damon Clear 2', 'Spark™ Clear Aligners', 'VectorTAS', 'SmartArch™', 'Symetri™ Clear', 'Orascoptic'];

/** The two offers the current home page opens with (pop-ups there, a section here). */
export const OFFERS = [
  {
    kicker: 'Offre exceptionnelle',
    title: 'Loupes HDL Prismes Orascoptic',
    text: 'Une occasion exclusive de bénéficier de la qualité et de la précision Orascoptic à des conditions particulièrement avantageuses : −30 % sur toute commande passée avant le 15 décembre 2026, en grossissement 3.5x, 4.5x ou 5.5x.',
    points: ['Champ de vision exceptionnel', 'Qualité optique supérieure', 'Confort optimal', 'Précision au quotidien'],
    note: 'Offre valable jusqu’au 15 décembre 2026.',
    image: '/img/home/offre-orascoptic-hdl-prismes.png',
    cta: 'Commander',
  },
  {
    kicker: 'Spark™ Clear Aligner System',
    title: 'Advanced Clear Aligner Technology',
    text: 'Ormodent a eu le privilège de participer au MOS 2026, avec le lancement officiel de Spark Aligners au Maroc, aux côtés de l’équipe Ormco Middle East et du Dr. Enzo Pasciuti.',
    points: [],
    note: '',
    image: '/img/home/spark-aligner.png',
    cta: 'En savoir plus',
  },
];
