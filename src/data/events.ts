export type EventItem = {
  id: string;
  title: string;
  /** As printed on the current page: « les 05 et 06 Décembre 2026 ». */
  when: string;
  place: string;
  /** ISO date of the (first) day: sorts the list and tells upcoming from past. */
  date: string;
  kind: 'Formation' | 'Congrès' | 'Salon' | 'Séminaire';
  text: string[];
  image: string;
  gallery?: string[];
  brochure?: { label: string; href: string };
  /** A booking note (« Places limitées », a registration deadline). */
  note?: string;
  contact?: string;
};

const img = (f: string) => `/img/events/${f}`;

export const EVENTS_INTRO =
  'Ormodent Maroc propose des formations et des séminaires réservés aux professionnels de santé. Vous trouverez ci-dessous la liste de tous les cours et congrès Ormco, ainsi que l’information relative à d’autres évènements de la filière.';

export const EVENTS: EventItem[] = [
  {
    id: 'damon-ultima-vectortas-2026',
    title: 'Journées de formation Damon Ultima & VectorTAS – Mini-vis',
    when: 'les 05 et 06 Décembre 2026',
    place: 'Hôtel Hyatt Regency Casablanca',
    date: '2026-12-05',
    kind: 'Formation',
    text: [
      'Ormodent a le plaisir de vous convier à deux journées de formation exclusives consacrées aux systèmes Damon Ultima et Vector TAS avec mini-vis, animées par les Dr Ramon Perera et Dr Haitham Dahan.',
      'Deux journées dédiées au perfectionnement de vos pratiques cliniques et à la découverte de nouvelles approches thérapeutiques en orthodontie.',
    ],
    image: img('SAVE-THE-DATE-DATE-05-ET-06-DECEMBRE-26.png'),
    brochure: { label: 'Télécharger la brochure', href: '/docs/Dr.-Ramon-Perera-Grau-Dr-Haithem-Dhan-Morocco.pdf.pdf' },
    note: 'Places limitées',
  },
  {
    id: 'masterclass-damon-ultima-2026',
    title: 'Masterclass Damon Ultima avec Dr Jacques-Yves Assor',
    when: 'les 10 et 11 Juillet 2026',
    place: 'Hôtel Four Seasons Casablanca',
    date: '2026-07-10',
    kind: 'Formation',
    text: [
      'Ormodent a le plaisir de vous inviter à une Masterclass exclusive animée par le Dr Jacques-Yves Assor.',
      'Deux journées intensives dédiées au système Damon Ultima : protocoles, repositionnement, optimisation clinique et cas pratiques.',
    ],
    image: img('MASTERCLASS-DAMON-ULTIMA-ORMCO.jpg'),
    brochure: { label: 'Télécharger la brochure', href: '/docs/Masterclass-Damon-Ultima.pdf' },
    note: 'Places limitées',
  },
  {
    id: 'spark-aligner-2026',
    title: 'Cours éducatif SPARK Aligner avec Dr Pierre-Antoine DIAN',
    when: 'le 13 Juin 2026',
    place: 'Hôtel Hyatt Regency Casablanca',
    date: '2026-06-13',
    kind: 'Formation',
    text: [
      'Ormodent a le plaisir de vous inviter à un cours éducatif exclusif animé par le Dr Pierre-Antoine DIAN.',
      'Une journée exclusive sur l’intégration des aligneurs Spark dans la pratique quotidienne de l’orthodontie.',
    ],
    image: img('Affiche.jpeg'),
    brochure: { label: 'Télécharger la brochure', href: '/docs/Dr.-Pierre-Antoine-Dian-4-2.pdf' },
    note: 'Places limitées',
  },
  {
    id: 'mos-2026',
    title: 'MOS 2026 : lancement officiel de Spark Aligners au Maroc',
    when: 'les 09, 10 et 11 Avril 2026',
    place: 'Hôtel Hyatt Regency – Casablanca',
    date: '2026-04-09',
    kind: 'Congrès',
    text: [
      'Ormodent a eu le privilège de participer au MOS 2026, un événement marquant pour nous, notamment avec le lancement officiel de Spark Aligners au Maroc, aux côtés de l’équipe Ormco Middle East et du Dr. Enzo Pasciuti. C’était un moment fort pour notre équipe !',
      'Merci à tous ceux qui sont passés nous voir, échanger et découvrir ces innovations.',
    ],
    image: img('WhatsApp-Image-2026-04-13-at-09.14.14-2.jpeg'),
    gallery: [img('WhatsApp-Image-2026-04-13-at-09.14.14.jpeg'), img('WhatsApp-Image-2026-04-20-at-11.44.23-1.jpeg'), img('WhatsApp-Image-2026-04-20-at-11.44.23.jpeg')],
  },
  {
    id: 'journees-dentaires-oriental-2025',
    title: 'Les Journées Dentaires de l’Oriental – Saïdia',
    when: 'les 27 et 28 Juin 2025',
    place: 'Hôtel Iberostar – Saïdia',
    date: '2025-06-27',
    kind: 'Congrès',
    text: [
      'Ormodent a eu le plaisir de participer, les 27 et 28 juin, à la Journée Dentaire de l’Oriental en tant que Sponsor Silver.',
      'Un événement riche en échanges, rencontres et découvertes, aux côtés de professionnels passionnés venus de toute la région. Merci aux organisateurs pour cette belle édition, et à tous ceux qui ont visité notre stand pour découvrir nos solutions innovantes en orthodontie !',
    ],
    image: img('journees-dentaires-de-loriental.jpg'),
  },
  {
    id: 'formation-damon-benzakour-2025',
    title: 'Formation experte Système Damon avec le Dr Majid Benzakour',
    when: 'les 24 et 25 Mai 2025',
    place: 'Hôtel Rabat Marriott – Rabat',
    date: '2025-05-24',
    kind: 'Formation',
    text: [
      'Retour en images sur la formation experte dédiée au système Damon, animée par le Dr Majid Benzakour. Deux jours d’échanges, de perfectionnement et d’optimisation à Rabat, rassemblant des praticiens engagés dans une orthodontie de qualité.',
    ],
    image: img('WhatsApp-Image-2025-05-29-at-12.09.45-1.jpeg'),
    brochure: { label: 'Télécharger la brochure', href: '/docs/Brochure-Cours-Systeme-Damon-Dr-Benzakour.pdf' },
  },
  {
    id: 'mos-2025',
    title: 'MOS 2025',
    when: 'les 13, 14 et 15 Février 2025',
    place: 'Hôtel Hyatt Regency – Casablanca',
    date: '2025-02-13',
    kind: 'Congrès',
    text: [
      'Ormodent a eu le plaisir de participer au MOS 2025, qui s’est tenu les 13, 14 et 15 février 2025 à l’hôtel Hyatt Regency à Casablanca. Ce fut une belle occasion de partager notre expertise en orthodontie et de présenter nos solutions innovantes pour accompagner les praticiens dans l’optimisation de leurs traitements.',
      'Merci à tous ceux qui sont passés nous voir sur notre stand. Nous avons hâte de vous retrouver lors de nos prochaines formations et événements !',
    ],
    image: img('WhatsApp-Image-2025-02-18-at-11.06.57.jpeg'),
    gallery: [img('6cc7a489-26dd-44c5-bf7e-889d19b2419d.jpg'), img('WhatsApp-Image-2025-02-18-at-11.06.47.jpeg'), img('WhatsApp-Image-2025-02-18-at-11.06.50.jpeg')],
  },
  {
    id: 'damon-bentahar-2024',
    title: 'L’efficacité thérapeutique du Système Damon avec le Dr Zakaria Bentahar',
    when: 'le 19 Octobre 2024',
    place: 'Hôtel Marriott – Rabat',
    date: '2024-10-19',
    kind: 'Formation',
    text: [
      'Ormodent a eu le plaisir d’organiser une session enrichissante le 19 octobre au Rabat Marriott avec le Dr Zakaria Bentahar, dédiée à l’efficacité thérapeutique du Système Damon.',
      'Une journée de formation et de partage de connaissance, qui a permis aux participants de découvrir les meilleures pratiques et les dernières innovations en orthodontie pour optimiser les résultats des traitements avec le Damon System.',
    ],
    image: img('DAMON-COURSE-19-Octobre-2024_page-0001.jpg'),
    gallery: [img('WhatsApp-Image-2024-10-19-at-09.44.00.jpeg'), img('WhatsApp-Image-2024-10-19-at-17.01.35.jpeg'), img('WhatsApp-Image-2024-10-19-at-17.01.34-3.jpeg')],
    brochure: { label: 'Télécharger la brochure', href: '/docs/DAMON-COURSE-19-Octobre-2024.pdf' },
  },
  {
    id: 'journees-oriental-2024',
    title: 'Les 24èmes Journées Dentaires de l’Oriental',
    when: 'les 24 et 25 Mai 2024',
    place: 'Hôtel Iberostar – Saïdia',
    date: '2024-05-24',
    kind: 'Congrès',
    text: [
      'Ormodent a eu le plaisir de participer en tant que sponsor silver aux 24èmes journées de l’Oriental. Un évènement qui a permis de rencontrer et d’échanger avec les acteurs du secteur de l’orthodontie mais également de communiquer autour des produits de la marque ORMCO.',
    ],
    image: img('441393236_428651989947134_2089994909765278152_n.jpg'),
    gallery: [img('WhatsApp-Image-2024-05-24-at-09.28.40-2.jpeg'), img('WhatsApp-Image-2024-05-24-at-09.28.40.jpeg'), img('WhatsApp-Image-2024-05-25-at-10.10.30.jpeg')],
  },
  {
    id: 'damon-initiation-integration-2024',
    title: 'Formation DAMON SYSTEM Initiation & Intégration',
    when: 'les 27 et 28 Avril 2024',
    place: 'Hôtel Marriott Rabat',
    date: '2024-04-27',
    kind: 'Formation',
    text: [
      'Ormodent Maroc a organisé en collaboration avec le Dr Majid Benzakour une formation de deux jours les 27 et 28 Avril 2024 à Rabat sur le système DAMON « Initiation & Intégration ».',
      'Une occasion inestimable d’approfondir les connaissances des participants et de leur faire découvrir les dernières innovations et techniques de l’orthodontie moderne afin d’offrir à leurs patients le meilleur traitement orthodontique possible.',
    ],
    image: img('depliant_page-0001-Copie.jpg'),
    gallery: [img('WhatsApp-Image-2024-04-29-at-10.13.51.jpeg'), img('PHOTO-2024-05-03-16-58-12_3.jpg'), img('WhatsApp-Image-2024-04-29-at-10.13.51-1.jpeg')],
    brochure: { label: 'Télécharger la brochure', href: '/docs/Formation-Brochure.pdf' },
  },
  {
    id: 'envista-summit-2023',
    title: 'ENVISTA SUMMIT – Dubaï du 11 au 13 Mai 2023',
    when: 'du 11 au 13 Mai 2023',
    place: 'Dubaï',
    date: '2023-05-11',
    kind: 'Congrès',
    text: [
      'Etes-vous prêts pour vivre l’expérience inédite, d’un programme riche et complet, que des conférenciers de renommée mondiale partageront avec vous sur les meilleures pratiques et les dernières nouveautés de l’industrie dentaire ?',
      'Envista summit, qui se tiendra à Dubai du 11 au 13 Mai 2023, sera une occasion à ne pas rater pour découvrir plusieurs marques Envista, notamment la marque Ormco qui dévoilera le système Spark™ Clear Aligner ainsi que le dernier né de la gamme de Brackets et fils Ormco, le système Damon Ultima™.',
      'Inscrivez-vous sans tarder avant le 18 mars 2023, profiter d’une réduction de plus de 4.000,00 DH sur les frais d’inscription et rejoignez cet évènement dentaire mondial pour enrichir d’avantage vos connaissances, fournir des soins de qualité à vos patients et rencontrer des professionnels de la santé bucco-dentaire du monde entier.',
      'Pour plus d’informations sur cet événement, visitez le lien : https://urlz.fr/kPtj',
    ],
    image: img('EVENT-DUBAI-SUMMIT-2023.png'),
    note: 'Date limite d’inscription 26 avril 2023.',
  },
  {
    id: 'congres-arabe-orthodontie-2023',
    title: 'Ormodent Maroc participe au 15ème Congrès Arabe de l’Orthodontie',
    when: 'du 16 au 19 Février 2023',
    place: 'Hôtel Hyatt Regency – Casablanca',
    date: '2023-02-16',
    kind: 'Congrès',
    text: [
      'Ormodent Maroc participe au 15ème Congrès Annuel Arabe de l’Orthodontie, Congrès organisé cette année par la Moroccan Orthodontic Society (MOS) en jumelage avec la Arab Orthodontic Society, du 16 au 19 Février 2023 à l’Hôtel Hyatt Regency Casablanca, sous le thème de l’Orthodontie Digitale.',
      'Ce Congrès sera une occasion pour rencontrer les Orthodontistes Marocains, Africains, Arabes et de par le Monde, pour un échange purement scientifique qui vous permettra d’apprendre, d’avancer et d’innover, et continuera d’être un véritable moteur de développement de l’orthodontie nationale pour que celle-ci offre des soins à la pointe de la technologie à nos concitoyens.',
    ],
    image: img('Ormodent-Maroc-participe-au-15eme-Congres-Arabe-de-lOrthodontie-.jpg'),
  },
  {
    id: 'damon-efficacite-therapeutique-3',
    title: 'Système DAMON : Pour Plus d’Efficacité Thérapeutique, 3ème édition',
    when: 'Module I : 17 & 18 décembre 2022 · Module II : 08 & 09 avril 2023 · Module III : 08 & 09 juillet 2023',
    place: 'Hôtel Hyatt Regency – Casablanca',
    date: '2022-12-17',
    kind: 'Formation',
    text: [
      'Après le succès qu’a connu la première et la deuxième édition de la formation sur le Système DAMON, animées par le Pr Zakaria BENTAHAR, et compte tenu de la forte demande pour la formation avancée sur le système DAMON, Ormodent Maroc a le plaisir de vous annoncer que la troisième édition sous le thème « Système DAMON : Pour Plus d’Efficacité Thérapeutique. », sera tenue à l’Hôtel Hyatt Regency de Casablanca et sera réalisée sous 3 modules.',
      'Pour plus de détails, d’informations et pour votre inscription à cette formation DAMON, nous vous invitons à consulter la brochure ou à contacter l’équipe Ormodent Maroc (distributeur des produits Ormco).',
    ],
    image: img('Formation-Systeme-Damon-2.jpg'),
    brochure: { label: 'Télécharger DAMON-COURSE', href: '/docs/DAMON-COURSE-3rnd.pdf' },
    contact: '05.37.71.71.97 / 59 · 06.61.37.39.90 · 06.61.37.39.91',
  },
  {
    id: 'seminaire-damon-ultima-2022',
    title: 'Séminaire découverte du Système DAMON ULTIMA™',
    when: 'Samedi 12 Novembre 2022',
    place: 'Hôtel Hyatt Regency – Casablanca',
    date: '2022-11-12',
    kind: 'Séminaire',
    text: [
      'Le premier séminaire découverte du Système DAMON Ultima, organisé par Ormodent Maroc avec la participation d’Ormco. C’est une journée à ne pas rater pour mieux comprendre les spécificités de ce nouveau système unique qui est un tournant dans le monde de l’auto ligaturant. Le conférencier de renommée internationale, Dr Skander ELLOUZE dévoilera l’ingénierie derrière ce système et présentera différents cas cliniques.',
    ],
    image: img('Formation-Systeme-Damon-1.jpg'),
    gallery: [img('Attendees2.jpg'), img('Dr-skander2.jpg'), img('Hotel-Hall.jpg')],
    brochure: { label: 'Télécharger la brochure', href: '/docs/Invitation-seminaire-RV-21x15cm-finale.pdf' },
    note: 'Date limite d’inscription : 08/11/2022 – Places limitées',
  },
  {
    id: 'formation-damon-module-3-2022',
    title: 'Formation : Système Damon',
    when: '29 et 30 Octobre 2022',
    place: 'Hôtel Hyatt Casablanca',
    date: '2022-10-29',
    kind: 'Formation',
    text: ['Thématique : Pour Plus d’Efficacité Thérapeutique – Module III', 'Conférencier : Dr. Zakaria BENTAHAR – D.M.D, MDSc, MSc, PhD, Professeur'],
    image: img('Formation-Systeme-Damon-Pour-Plus-dEfficacite-Therapeutique-1.jpg'),
  },
  {
    id: 'amd-du-nord-2022',
    title: 'Événement de l’AMD du Nord',
    when: 'Du jeudi 29 Septembre au 02 Octobre 2022',
    place: 'Hôtel Farah Tanger',
    date: '2022-09-29',
    kind: 'Congrès',
    text: [
      'Ormodent Maroc participe à l’événement de l’AMD du Nord sous le thème « Les échecs en dentisterie : de la prévention à la gestion ».',
      'Pour toutes informations complémentaires sur l’événement contactez Mr Anass Benkirane, vice-Président de l’AMD du Nord au : +212.6.61.20.60.82',
    ],
    image: img('Evenement-de-lAMD-du-Nord-2.jpg'),
  },
  {
    id: 'summer-meeting-colfmdc-2022',
    title: 'Summer meeting du COLFMDC',
    when: '02 juillet 2022',
    place: 'Hôtel Hyatt Regency de Casablanca',
    date: '2022-07-02',
    kind: 'Congrès',
    text: ['Ormodent a participé au Summer meeting du COLFMDC (Collège des Orthodontistes Lauréats de la Faculté de Médecine Dentaire de Casablanca).'],
    image: img('Summer-meeting-du-COLFMDC.jpg'),
  },
  {
    id: 'cdfodf-2022',
    title: '2ème journée scientifique du Collège de Formation en Orthopédie',
    when: '18 Juin 2022',
    place: 'Hôtel Mogador de Casablanca',
    date: '2022-06-18',
    kind: 'Congrès',
    text: ['Ormodent a participé à la 2ème journée scientifique du Collège de Formation en Orthopédie Dento-Faciale – CDFODF.'],
    image: img('2eme-journee-scientifique-du-College-de-Formation-en-Orthopedie-copie.jpg'),
  },
];

/** « Today » for the upcoming / past split is the build date. */
export const isUpcoming = (e: EventItem, now = new Date()) => new Date(e.date + 'T23:59:59') >= now;
