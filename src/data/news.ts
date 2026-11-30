export type Article = {
  /** The current WordPress address, kept as is (/<slug>/). */
  slug: string;
  title: string;
  date: string;
  author: string;
  image: string;
  text: string[];
  link?: { label: string; href: string };
};

export const ARTICLES: Article[] = [
  {
    slug: 'https-ormcoeurope-com-fr-wp-content-uploads-sites-36-2025-11-course-calendar-2026-pdf',
    title: 'Planning des Cours Ormco France 2026',
    date: '2025-12-12',
    author: 'Ormodent Maroc',
    image: '/img/news/planning-2026.png',
    text: ['Découvrez le planning des Cours Ormco France 2026'],
    link: { label: 'Télécharger le planning', href: 'https://ormcoeurope.com/fr/wp-content/uploads/sites/36/2025/11/Course-Calendar-2026.pdf' },
  },
  {
    slug: 'planning-des-cours-ormco-france-2024-2',
    title: 'Planning des Cours Ormco France 2025',
    date: '2024-12-23',
    author: 'Ormodent Maroc',
    image: '/img/news/planning-2025.jpg',
    text: ['Découvrez le planning des Cours Ormco France 2025'],
    link: {
      label: 'Télécharger le planning',
      href: 'https://ormcoeurope.com/fr/wp-content/uploads/sites/36/2024/11/Brochure-A4-4pp_Les-seminaires-et-les-webinaires-2025_WEB-5.pdf',
    },
  },
  {
    slug: 'planning-des-cours-ormco-france-2024',
    title: 'Planning des Cours Ormco France 2024',
    date: '2024-06-11',
    author: 'Ormodent Maroc',
    image: '/img/news/planning-2024.png',
    text: ['Découvrez le planning des Cours Ormco France 2024'],
    link: { label: 'Télécharger le planning', href: '/docs/Les-seminaires-et-les-webinaires-2024_WEB.pdf' },
  },
  {
    slug: 'planning-des-cours-ormco-france-2023',
    title: 'Planning des Cours Ormco France 2023',
    date: '2023-01-28',
    author: 'Ormodent Maroc',
    image: '/img/news/planning-2023.jpg',
    text: ['Découvrez le planning des Cours Ormco France 2023'],
    link: { label: 'Téléchargez le planning', href: '/docs/FR-Planning-cours-2023_WEB-11.pdf' },
  },
  {
    slug: 'programme-seminaires-ormco-2022',
    title: 'Programme séminaires Ormco 2022',
    date: '2021-10-18',
    author: 'Ormodent Maroc',
    image: '/img/news/seminaires-2022.jpg',
    text: ['Découvrez le planning des Séminaires Ormco 2022'],
    link: { label: 'Téléchargez le planning', href: '/docs/Planning-Cours-2022.MAJ_7.3.22.pdf' },
  },
  {
    // The current page has a title and a picture, and no text yet.
    slug: 'les-seminaires-ormco',
    title: 'Les séminaires Ormco',
    date: '2021-07-16',
    author: 'Ormodent Maroc',
    image: '/img/news/les-seminaires-ormco.jpg',
    text: [],
  },
  {
    slug: 'ormco-newsletter-le-mag-9',
    title: 'Ormco newsletter l’e-mag #9',
    date: '2020-09-08',
    author: 'Ormodent Maroc',
    image: '/img/news/ormco-newsletter.jpg',
    text: [
      'Chère Docteur, cher Docteur,',
      'Novembre est le rendez-vous incontournable des Journées de l’Orthodontie qui se dérouleront du jeudi 7 au dimanche 10.',
      'Nous vous invitons à nous rejoindre nombreux sur le stand M07.',
      'Elles seront l’occasion de vous présenter nos produits phares : le bracket Damon Q2 et la contention Memotain mais aussi nos nouveautés : le Smartarch et les appareils Propel VPro+ et Excellerator RT. Vous pourrez aussi profiter des brèves Ormco pour y rencontrer nos conférenciers : les Drs Van Steenberghe, Dahan, Pourrat et Assor sur différentes thématiques.',
    ],
  },
];

const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export const frDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};
