export type Feature = { title: string; text: string };
export type Section = { title: string; text?: string[]; list?: string[]; items?: Feature[] };
export type Shot = { src: string; caption?: string };
export type Product = {
  slug: string;
  name: string;
  /** Product shots sit on white or transparency: they are shown on a porcelain panel, never on the dark page. */
  image: string;
  lead: string[];
  sections?: Section[];
  gallery?: Shot[];
  galleryTitle?: string;
  /** The gallery's pictures are shot on black: show them on a dark panel, not porcelain. */
  galleryDark?: boolean;
  pdfs?: { label: string; href: string; note?: string }[];
  /** The closing question of the current product page (« Vous voulez en savoir plus… ? »). */
  more?: string;
};
export type Group = { title?: string; slugs: string[] };
export type Category = { id: string; title: string; image: string; groups: Group[] };

const shot = (slug: string) => `/img/products/shots/${slug}.png`;

export const PRODUCTS: Product[] = [
  // Brackets autoligaturants
  {
    slug: 'damon-ultima',
    name: 'Damon Ultima™',
    image: shot('damon-ultima'),
    lead: [
      'Le système Damon Ultima est le premier dispositif orthodontique permettant une expression complète du torque, pour des finitions plus rapides et plus précises. Entièrement repensé pour réduire le jeu à son minimum ce dispositif permet un contrôle précis de la rotation, de l’angulation et du torque.',
    ],
    sections: [
      {
        title: 'Contrôle précis',
        text: [
          'Un contrôle des rotations obtenu dès le 1er arc Damon Ultima rectangulaire à bords arrondis .014x.0275. Un contrôle complet de l’angulation et du torque obtenu avec le second arc Damon Ultima rectangulaire à bords arrondis .018x.0275.',
        ],
        items: [
          { title: 'Contrôle de la rotation', text: 'L’engagement de l’arc Damon Ultima rectangulaire à bords arrondis apporte les points de contacts horizontaux qui vont permettre de corriger la rotation.' },
          { title: 'Contrôle de l’angulation', text: 'La gorge en parallélogramme génère les points de contact verticaux qui vont permettre un contrôle de l’angulation plus tôt dans le traitement.' },
          { title: 'Contrôle du torque', text: 'La gorge en parallélogramme génère les points de contact verticaux qui vont permettre l’expression complète du torque sans avoir à augmenter les niveaux de force.' },
        ],
      },
      {
        title: 'Options de linguoversion / labioversion pour un meilleur contrôle du torque',
        text: [
          'Afin de faciliter le placement et les finitions, le bracket Ultima a été conçu pour que les centres des gorges soient alignés quel que soit le type de bracket utilisé. Le bracket Ultima est conçu pour exprimer le torque souhaité en étant positionné au point FA de Andrews (point médian de l’axe de la couronne clinique).',
        ],
      },
    ],
    galleryTitle: 'Dispositif amélioré : simple, pratique et fiable',
    galleryDark: true,
    gallery: [
      { src: '/img/products/damon-ultima/slider-1-7-400x317.jpg', caption: 'Des ailettes entièrement repensées pour une rétention optimale des chaînettes' },
      { src: '/img/products/damon-ultima/slider-2-2-400x317.jpg', caption: 'Un volet facile à ouvrir et à fermer pendant toute la durée du traitement' },
      { src: '/img/products/damon-ultima/slider-3-400x317.jpg', caption: 'Des ailettes profilées pour plus de confort et moins d’interférences occlusales' },
      { src: '/img/products/damon-ultima/slider-4-400x317.jpg', caption: 'La base en treillis de calibre 80 permet une adhérence optimale tout au long du traitement et une dépose facile' },
      { src: '/img/products/damon-ultima/slider-5-400x317.jpg', caption: 'La base rhomboïde avec ligne médiane gravée pour un placement optimal du bracket' },
      { src: '/img/products/damon-ultima/slider-6-400x317.jpg', caption: 'Une gorge verticale permet l’insertion facile d’un crochet amovible conçu pour l’utilisation durable des élastiques et auxiliaires Ormco' },
    ],
    pdfs: [{ label: 'Damon Ultima System Brochure', note: 'Français', href: '/docs/Damon-Ultima-doctor-FR.pdf' }],
  },
  {
    slug: 'damon-q2',
    name: 'Damon Q2',
    image: shot('damon-q2'),
    lead: [
      'Fruit de 20 ans d’innovations inspirées par les orthodontistes du monde entier, la 8ème génération de brackets Damon a vu le jour : Damon™ Q2. Ce système, qui allie des brackets autoligaturants passifs, des séquences d’arcs de force faible et des protocoles de traitement recommandés, a déjà fait ses preuves en traitant des millions de patients.',
    ],
    sections: [
      {
        title: 'Fiable. Facile d’utilisation.',
        text: [
          'L’ouverture et la fermeture des brackets Damon Q2 sont faciles grâce à la glissière coulissante brevetée SpinTek™ qui permet des changements d’arcs rapides et confortables pour le patient tout au long du traitement.',
          'Facile à ouvrir : pour ouvrir, insérer l’extrémité plate de l’instrument SpinTek™ dans la fente d’ouverture et tourner d’un quart de tour. Aucune force n’étant exercée sur la dent, le patient ne ressent aucune gêne au moment de l’ouverture des brackets.',
          'Facile à fermer : pour fermer, repousser la glissière SpinTek™ à l’aide de votre doigt ou de l’instrument. Attendez de sentir le clic qui vous garantira la fermeture complète de la porte.',
        ],
      },
      {
        title: 'Polyvalent. Pratique.',
        text: [
          'Grâce à de larges espaces sous les ailettes, ce bracket s’adapte à tous types de chaînettes, d’élastiques, de ligatures en acier et autres auxiliaires, offrant de nombreuses possibilités de traitement.',
          'Ce bracket de petite taille au profil réduit a des contours lisses et arrondis qui garantissent au patient un confort optimal.',
        ],
      },
      {
        title: 'Efficace et précis.',
        text: ['Ses 4 parois solides et son slot haute précision de .022x.0275 offrent 2 fois plus de contrôle de la rotation** pour une qualité de finition supérieure.'],
      },
      {
        title: 'Fiable. Résistant.',
        list: [
          'La base arrondie et le nouveau repère vertical facilitent le positionnement du bracket.',
          'Les crochets amovibles* ou permanents (option) ont été renforcés pour résister durablement aux tractions exercées par les élastiques et autres auxiliaires Ormco. Ajouter la référence des crochets amovibles Damon Q2 : Crochet amovible pour bracket Damon Q2(30) : 242-0037',
        ],
      },
    ],
    gallery: [
      { src: '/img/products/damon-q2/damon_q2_1.png' },
      { src: '/img/products/damon-q2/damon_q2_2.jpg' },
      { src: '/img/products/damon-q2/damon_q2_3b.jpg' },
      { src: '/img/products/damon-q2/damonq2_4.jpg' },
    ],
    pdfs: [{ label: 'Damon Q2 brochure docteur', href: '/docs/762-6395-DamonQ2-brochure-DR.pdf' }],
  },
  {
    slug: 'damon-q',
    name: 'Damon Q',
    image: shot('damon-q'),
    lead: ['Le bracket entièrement métallique Damon Q présente une avancée en matière de technologie autoligaturante passive.'],
    sections: [
      {
        title: 'Plus qu’une évolution',
        list: [
          'Un profil plat et une profondeur de slot optimisée pour des finitions précises. Porte innovante SpinTek™, équipée d’un bord d’attaque biseauté facilitant l’insertion du fil. Commercialisé avec des jauges de positionnement pour un collage plus précis et des slots doubles permettant de loger les auxiliaires destinés à de nouvelles applications thérapeutiques.',
          'Novice dans l’utilisation des autoligaturants passifs ou expert, le bracket Damon Q vous permettra un mouvement dentaire mieux maîtrisé, avec des résultats cliniques optimisés.',
        ],
      },
      {
        title: 'Résultat et fiabilité',
        list: [
          'Ses 4 parois solides couplées à une profondeur de gorge réduite sur les brackets des incisives inférieures permettent un contrôle du torque et des rotations plus efficaces.',
          'Sa fabrication en acier inoxydable injecté de qualité 17-4 lui confère solidité et durabilité pendant tout le traitement.',
        ],
      },
      {
        title: 'Performance',
        list: [
          'Le slot horizontal secondaire offre une polyvalence accrue, notamment pour le traitement des canines ectopiques et des latérales palatines.',
          'Un slot vertical permet d’insérer un crochet amovible.',
          'Une jauge de positionnement et une base rhomboïdale munie d’un axe vertical gravé facilitent le placement des brackets.',
          'La couleur de la jauge permet d’identifier facilement le type de torque : vert pour le torque faible, bleu pour le torque standard, rouge pour le torque élevé.',
        ],
      },
      {
        title: 'Changement d’arc facile et rapide',
        list: ['La porte coulissante innovante SpinTek™, à bord lingual biseauté facilite l’insertion du fil et se referme facilement à tous les stades du traitement.'],
      },
      {
        title: 'Confort et esthétique',
        list: ['Son profil plat, ses dimensions réduites associés à des angles arrondis et lisses permettent de limiter les interférences occlusales, tout en offrant au patient plus de confort et d’esthétique.'],
      },
    ],
    gallery: [
      { src: '/img/products/damon-q/BLOQUE_1-3-2.png' },
      { src: '/img/products/damon-q/BLOQUE_2-6.png' },
      { src: '/img/products/damon-q/BLOQUE_3_DAMON_Q.png' },
      { src: '/img/products/damon-q/BLOQUE_4-2.png' },
      { src: '/img/products/damon-q/BLOQUE_6_DAMON_Q.png' },
    ],
    pdfs: [{ label: 'Système DAMON - 762-4923', href: '/docs/brochure-damon-brochure-patient-762-4923.pdf' }],
  },
  {
    slug: 'damon-clear2',
    name: 'Damon Clear 2',
    image: shot('damon-clear2'),
    lead: [
      'Damon Clear 2 allie les avantages de la basse friction, qui a fait ses preuves cliniques dans la technologie d’auto-ligature passive, à l’esthétique que les patients soucieux de leur image exigent de nos jours. Le résultat de cette alliance est un appareil pratiquement invisible qui dépasse toutes les attentes esthétiques et fonctionnelles. Damon Clear 2 – l’innovation véritable en totale transparence.',
    ],
    sections: [
      {
        title: 'Résultat et esthétique',
        list: [
          'Des brackets d’auto-ligature passive complètement esthétiques, d’une conception unique.',
          'Le PCA (oxyde d’aluminium poly cristallin) est un matériau indécolorable, imperméable à la coloration par le café, la moutarde, le vin rouge ou autres agents.',
          'Il supprime la nécessité d’employer des matériaux élastomériques, qui se colorent et accumulent des bactéries durant le traitement.',
          'Une technologie avancée d’auto-ligature passive avec une force de ligature légère, qui minimise la résistance à la friction et produit un mouvement dentaire plus performant.',
        ],
      },
      {
        title: 'Une résistance accrue',
        list: [
          'Une construction robuste avec un volet, un slot et des plots renforcés, assurant une résistance et une longévité exceptionnelles.',
          'Quatre parois solides permettent une expression efficace du torque et une maîtrise des rotations pour obtenir des finitions précises.',
        ],
      },
      {
        title: 'Confort',
        list: [
          'Les lignes douces et arrondies procurent un confort exceptionnel au patient.',
          'La rétention mécanique de la base usinée à l’acide assure une force d’adhérence optimale et une fiabilité accrue.',
          'Il existe des brackets – en option – avec de discrets crochets adoucis, pour les élastiques et autres éléments auxiliaires.',
          'Avec l’instrument de descellement Damon Clear 2, la dépose des brackets est simple et rapide. Le nettoyage des débords à la fraise ou au grattoir n’est pas nécessaire.',
        ],
      },
      {
        title: 'Précision de la pose des brackets',
        list: [
          'Les jauges de placement amovibles d’une part, la forme rhomboïdale du bracket et de la base d’autre part, vous guident lors du placement du bracket afin d’améliorer l’arc du sourire.',
          'Le code couleur des jauges de placement des brackets (3 à 3) indique le type de torque (3-3).',
        ],
      },
      {
        title: 'Une performance éprouvée',
        list: [
          'Damon Clear 2 est l’aboutissement d’un grand effort de développement qui s’appuie sur plusieurs études multi-centre in vivo, des recherches universitaires par des tiers, et de nombreux tests de vérification de la conception.',
          'Tant du point de vue du torque comme du contrôle des rotations, ainsi que de la fiabilité du collage et du confort du patient, Damon Clear 2 surpasse toutes les spécifications des autres appareils esthétiques, tant auto-ligaturants comme aux systèmes doubles.',
        ],
      },
      {
        title: 'Protocole d’arcs',
        list: [
          'Damon Clear 2 est conçu pour son utilisation avec les fils de force modulée d’Ormco, afin d’obtenir un mouvement dentaire rapide et efficace. Pour un résultat et une fiabilité optimaux, il faut utiliser la mécanique et la séquence correcte de fils Damon.',
        ],
      },
    ],
    gallery: [
      { src: '/img/products/damon-clear2/BLOQUE_1-2-1.jpg' },
      { src: '/img/products/damon-clear2/BLOQUE_1-3.jpg' },
      { src: '/img/products/damon-clear2/BLOQUE_4_DAMON_CLEAR-1-1.jpg' },
      { src: '/img/products/damon-clear2/BLOQUE_5_DAMON_CLEAR.jpg' },
      { src: '/img/products/damon-clear2/BLOQUE_6_DAMON_CLEAR-1.png' },
    ],
    more: 'Vous voulez en savoir plus sur le bracket Damon Clear 2 ?',
  },
  // Brackets conventionnels
  {
    slug: 'mini-diamond',
    name: 'Mini Diamond',
    image: shot('mini-diamond'),
    lead: ['Le Mini Diamond est la réponse au besoin d’un bracket orthodontique plus esthétique pour les patients. Il réduit les dimensions du bracket au minimum sans compromettre sa fonction.'],
    pdfs: [{ label: 'Brochure Mini Diamond', href: '/docs/Mini-diamond-catalogue.pdf' }],
    more: 'Vous voulez en savoir plus sur le bracket Mini Diamond ?',
  },
  {
    slug: 'orthos',
    name: 'Orthos',
    image: shot('orthos'),
    lead: ['Orthos est le produit de l’analyse anatomique par ordinateur de plusieurs centaines de cas orthodontiques. C’est le premier système dessiné par ordinateur qui coordonne le développement des brackets et des fils.'],
    pdfs: [{ label: 'Brochure Orthos', href: '/docs/Orthos-catalogue.pdf' }],
    more: 'Vous voulez en savoir plus sur le bracket Orthos ?',
  },
  {
    slug: 'orthos-mini-twin',
    name: 'Orthos Mini Twin',
    image: shot('orthos-mini-twin'),
    lead: [
      'Le Mini-Twin ajoute une forme rhomboïde à un système d’appareils d’arc droit. 30 % plus petit qu’un bracket double standard, le Mini-Twin a été conçu pour vous donner la maîtrise que vous exigez d’un appareil qui sera plus esthétique et plus confortable pour les patients.',
    ],
    pdfs: [{ label: 'Brochure Orthos Mini Twin', href: '/docs/Mini-Diamond-Twin-catalogue_fr-1.pdf' }],
    more: 'Vous voulez en savoir plus sur le bracket Orthos Mini Twin ?',
  },
  // Brackets esthétiques
  {
    slug: 'stb-lingual',
    name: 'STB Lingual',
    image: shot('stb-lingual'),
    lead: [
      'Le système lingual STb permet de traiter tous les types de cas, de manière simple et rapide tout en améliorant le confort du patient.',
      'Le bracket STB est un bracket lingual développé par les Drs Giuseppe SCUZZO et Kyoto TAKEMOTO. Son profil aminci et ses contours arrondis minimisent l’inconfort et les difficultés d’élocution.',
    ],
    sections: [
      { title: 'Qualité', list: ['Slot décalé en gingival pour un meilleur contrôle du mouvement dentaire.', 'Bracket prémolaire monoplot plus large pour un meilleur contrôle de rotation.'] },
      { title: 'Confort du patient', list: ['Bracket à profil plat de 1.5 mm, contours arrondis.', 'Les mécanismes de forces légères permettent un traitement qui ménage les tissus.'] },
      {
        title: 'Performance',
        list: ['Le bracket plus petit et étroit réduit l’interférence occlusale ; une plus grande distance interbrackets produit des forces plus légères.', 'La base du bracket adhère en toute sécurité à la surface de la dent.'],
      },
      {
        title: 'Simplicité',
        list: [
          'Un setup de collage indirect individualisé sur mesure pour chaque patient, permet un positionnement des brackets rapide, simple et précis.',
          'Des kits patients qui s’adaptent aux préférences et aux besoins thérapeutiques de chacun.',
        ],
      },
      {
        title: 'Mentions légales',
        text: [
          'Le bracket lingual STB (BSI CE0086 — Fabriqué par Ormco) sont des dispositifs médicaux de (classe IIa) pour soins dentaires réservés aux professionnels de santé, indiqué pour le déplacement des dents dans le cadre d’un traitement orthodontique — Lisez attentivement les instructions figurant dans la notice qui accompagne le dispositif médical ou sur l’étiquetage. Non remboursé par la sécurité sociale.',
        ],
      },
    ],
    gallery: [
      { src: '/img/products/stb-lingual/STB_BLOQUE_CALIDAD_2.png' },
      { src: '/img/products/stb-lingual/STB_BLOQUE_CONFORT.png' },
      { src: '/img/products/stb-lingual/STB_BLOQUE_EFI.png' },
      { src: '/img/products/stb-lingual/STB_BLOQUE_SIMPLICIDAD_2.png' },
    ],
    more: 'Vous voulez en savoir plus sur le bracket STB Lingual ?',
  },
  {
    slug: 'symetri-clear',
    name: 'Symetri™ Clear',
    image: shot('symetri-clear'),
    lead: [
      'Fabriqué en céramique polycristalline d’alumine, Symetri Clear propose les dernières avancées technologiques pour l’esthétique et la performance. Appartenant à la gamme d’arc droit d’Ormco et conçu avec des dimensions in/out optimisées pour exprimer la prescription McLaughlin, Bennett, et Trevisi*.',
    ],
    sections: [
      { title: 'Propriétés de la base', text: ['La base traitée au laser (brevet) est conçue pour que le bracket se détache de l’émail sans se fracturer tout en exerçant une force réduite (données internes).'] },
      { title: 'Une dépose simplifiée', text: ['La dépose à l’aide de la pince brevetée Symetri Clear™ est simple et sûre, sans risque d’abîmer le bracket. Une force minimale suffit pour le décoller sans le briser.'] },
      {
        title: 'Avantages du Symetri Clear bracket',
        list: [
          'Des plots robustes pour supporter les forces importantes exercées lors de la correction du torque',
          'Bords du slot arrondis afin de réduire l’encochage de l’arc et faciliter le glissement de celui-ci.',
          'Pince brevetée pour une dépose aisée sans briser le bracket',
          'Existe en prescription McLaughlin, Bennett et Trevisi',
          'Des contours lisses et arrondis pour plus de confort et plus de discrétion (réfléchissent moins la lumière).',
          'Un indicateur visuel axial aide à positionner et aligner le bracket avec précision.',
          'La signature Ormco base traitée au laser (brevet) pour un collage et une dépose efficaces.',
        ],
      },
    ],
    gallery: [{ src: '/img/products/symetri-clear/symetri_1.png' }, { src: '/img/products/symetri-clear/symetri_3.png' }],
    pdfs: [
      { label: 'Symetri Clear (docteur)', note: '762-6650', href: '/docs/Symetri-Clear_Doctor_Booklet-A4-FR_WEB7.pdf' },
      { label: 'Symetri Clear (docteur)', note: '762-6530', href: '/docs/brochure-symetri-clear-762-6530-docteur-.pdf' },
    ],
  },
  // Tubes molaires
  {
    slug: 'snaplink',
    name: 'Snaplink',
    image: shot('snaplink'),
    lead: [
      'Le tube 1ère molaire Snaplink autoligaturant est conçu en acier de qualité 17.4 selon le procédé MIM procurant solidité et fiabilité. Le tube Snaplink peut s’utiliser aussi bien avec des brackets conventionnels que des brackets autoligaturants.',
    ],
    more: 'Vous voulez en savoir plus sur le tube Snaplink ?',
  },
  {
    slug: 'accent-mini',
    name: 'Accent Mini',
    image: shot('accent-mini'),
    lead: [
      'Conçu en acier de qualité 17.4. Fabrication coulée (procédé MIM). Grille de rétention gravée au laser pour une meilleure adhésion. Crochet « T » ajustable sur les premières molaires inférieures pour faciliter la tenue des élastiques croisés.',
    ],
    more: 'Vous voulez en savoir plus sur le tube Accent Mini ?',
  },
  {
    slug: 'peerless',
    name: 'Peerless',
    image: shot('peerless'),
    lead: [
      'Les tubes Peerless convertibles existent en version simple, double et triple et sont disponibles à souder et à coller. Tous les tubes auxiliaires et F.E.O. présentent un offset distal de 0°. Cette orientation facilite l’insertion de la F.E.O. lorsque la molaire est en rotation.',
    ],
    more: 'Vous voulez en savoir plus sur le tube Peerless ?',
  },
  {
    slug: 'accent',
    name: 'Accent',
    image: shot('accent'),
    lead: ['Fabriqué en acier de qualité 17.4. Ouverture mésiale conique pour faciliter l’insertion des arcs. Disponible à coller et à souder. Existe avec extension distale sur les deuxièmes molaires.'],
    more: 'Vous voulez en savoir plus sur le tube Accent ?',
  },
  // Bagues
  {
    slug: 'washbon',
    name: 'Washbon',
    image: shot('washbon'),
    lead: ['Le premier choix pour la forme anatomique et la rétention.'],
    sections: [
      {
        title: 'Forme anatomique',
        list: [
          'Formée anatomiquement avec une très grande précision pour une adaptation sûre et une meilleure rétention.',
          'Anatomie droite ou gauche proportionnée en adéquation avec toutes les tailles de bagues pour un meilleur ajustement.',
          'Reproduction parfaite des trois cuspides vestibulaires de la 1ère molaire inférieure sur la bague.',
        ],
      },
      { title: 'Précision du positionnement', text: ['Un positionnement précis qui tient compte de toutes les variables : la taille de la bague, les dimensions et la prescription des tubes molaires.'] },
      {
        title: 'Technique de soudure',
        list: [
          'Le graphique résume les différentes positions standard, ainsi que la soudure de l’attache à la bague à un angle de 0° (le slot du bracket sera parallèle au bord occlusal de la bague).',
          'Ormco vous offre la possibilité d’acheter les bagues avec les brackets et les tubes présoudés, personnalisées pour chacun de vos patients. Si vous souhaitez bénéficier de ce service de soudure individualisée, indiquez le sens et le degré de variation par rapport à la norme (p. ex., 0.5 mm plus occlusal). Si vous spécifiez un angle individualisé, indiquez le signe plus (+) pour une inclinaison radiculaire distale, ou moins (-) pour une inclinaison radiculaire mésiale.',
        ],
      },
      {
        title: 'Avantages de nos bagues',
        list: [
          'Collage facile',
          'Résultat fiable grâce au micro sablage',
          'Marquage laser facile à lire',
          'Équilibre entre rigidité et adaptabilité',
          'Une forme adaptée à l’anatomie du patient, pour un ajustement parfait et fiable et une rétention supérieure',
        ],
      },
      {
        title: 'Caractéristiques principales des bagues Ormco',
        text: ['Les bagues et les couronnes molaires Ormco facilitent leur pose, adaptation et rétention.'],
        items: [
          { title: 'Feston occlusal', text: 'Un feston occlusal sur la partie distale des bagues supérieures évite tout dépassement de métal et élimine les interférences occlusales.' },
          { title: 'Proportionnées', text: 'Anatomie droite ou gauche proportionnée en adéquation avec toutes les tailles de bagues.' },
          { title: 'Épaisseur optimale', text: 'Le processus Orthin mis au point par Ormco affine les parois interproximales des bagues d’un tiers de leur épaisseur afin de faciliter l’insertion de la bague.' },
        ],
      },
    ],
    gallery: [{ src: '/img/products/washbon/BANDAS__CORONAS_BLOQUE_1.png' }, { src: '/img/products/washbon/BANDAS__CORONAS_BLOQUE_2.png' }],
    more: 'Vous voulez en savoir plus sur les bagues Washbon ?',
  },
  // Arcs et fils
  {
    slug: 'smartarch',
    name: 'SmartArch™',
    image: shot('smartarch'),
    lead: ['Découvrez l’arc SmartArch™, conçu pour que les cliniciens puissent passer à un arc de finition après 2 séquences d’arcs seulement.'],
    sections: [
      {
        title: 'Fondements scientifiques de SmartArch™',
        text: [
          'Le procédé breveté de traitement laser par impulsion programme SmartArch™ pour délivrer à chaque dent le niveau de force idéale (défini par les Drs Viecilli et Burstone selon la méthode des éléments finis) favorisant ainsi un déplacement dentaire plus rapide.',
        ],
      },
      {
        title: 'Principales caractéristiques de SmartArch™',
        items: [
          { title: 'Moins de séquences d’arcs', text: 'Une force idéale sur chaque dent.' },
          { title: '7 zones de forces différentes', text: 'Programmé pour délivrer la force idéale à chaque dent et répartir uniformément la pression exercée sur le ligament parodontal.' },
          { title: 'Moins de friction', text: 'Le traitement laser permet une réduction de la friction entre le fil et la surface des brackets, favorisant l’efficacité globale du traitement.' },
          { title: 'Conception numérique', text: 'Conçu par la méthode des éléments finis, SmartArch™ tient compte de différentes variables : distance interbrackets, taille des racines et rapport corono-radiculaire.' },
          { title: 'Moins de désengagements d’arcs', text: 'Moins d’urgences dues au désengagement de l’arc : une plus grande rigidité de l’arc dans sa partie postérieure, favorise son maintien en position dans le tube.' },
        ],
      },
    ],
    gallery: [{ src: '/img/products/smartarch/5-smart-arch-block.png' }],
    pdfs: [{ label: 'SmartArch™', href: '/docs/Flyer-A4-New-SmartArch-FR_WEB4.pdf' }],
  },
  {
    slug: 'fils-et-arcs-copper-ni-ti',
    name: 'Fils et arcs Copper Ni-Ti',
    image: shot('fils-et-arcs-copper-ni-ti'),
    lead: ['Grâce à la maîtrise des températures de transformation au cours de la fabrication, les forces sont contrôlées pour un mouvement léger et uniforme.'],
    more: 'Vous voulez en savoir plus sur les fils et arcs Copper Ni-Ti ?',
  },
  {
    slug: 'fils-et-arcs-ni-ti',
    name: 'Fils et arcs Ni-Ti',
    image: shot('fils-et-arcs-ni-ti'),
    lead: [
      'Les fils en nickel-titane Ormco ont la résilience et le retour élastique nécessaires pour un traitement efficace. L’utilisation du NiTi est indiquée pour le nivellement, l’alignement et le contrôle rotatif en début de traitement.',
    ],
    more: 'Vous voulez en savoir plus sur les fils et arcs Ni-Ti ?',
  },
  {
    slug: 'fils-et-arcs-tma',
    name: 'Fils et arcs TMA',
    image: shot('fils-et-arcs-tma'),
    lead: [
      'Ormco a participé au développement des premiers fils en Béta-titane il y a plus de 20 ans. La société a progressivement optimisé le process de fabrication, pour finalement déposer la marque TMA qui est, encore aujourd’hui, la référence orthodontique en termes de constance et de qualité.',
    ],
    more: 'Vous voulez en savoir plus sur les fils et arcs TMA ?',
  },
  // Élastomères
  {
    slug: 'elastiques',
    name: 'Élastiques',
    image: shot('elastiques'),
    lead: ['Élastiques Zoo Pack : des élastiques intra-oraux en latex de haute qualité. Disponibles en plusieurs tailles et couleurs.'],
    more: 'Vous voulez en savoir plus sur les élastiques ?',
  },
  {
    slug: 'chainettes',
    name: 'Chaînettes',
    image: shot('chainettes'),
    lead: ['Les chaînettes I et II sont des chaînes continues de modules de ligature, faciles à utiliser.'],
    more: 'Vous voulez en savoir plus sur les chaînettes ?',
  },
  {
    slug: 'ormolast',
    name: 'Ormolast',
    image: shot('ormolast'),
    lead: ['Ligatures élastométriques ORMCO. Ormolast sur branche courte : les short sticks.'],
    more: 'Vous voulez en savoir plus sur Ormolast ?',
  },
  {
    slug: 'autres',
    name: 'Autres élastomères',
    image: shot('autres'),
    lead: [
      'Pour la rétraction canine, correction des rotations, consolidation des espaces, découvrez plus de produits élastomères sur notre catalogue : Fils élastiques, tubes, Tie-Back et séparateurs.',
    ],
    more: 'Vous voulez en savoir plus sur les fils et tubes élastiques, Tie-Back et séparateurs ?',
  },
  // Extra-oraux
  {
    slug: 'masque-de-protraction',
    name: 'Masque de protraction',
    image: shot('masque-de-protraction'),
    lead: [
      'Il permet le mouvement dynamique de l’appui frontal et le glissement vertical de la mentonnière le long de la structure principale. Il en résulte un confort maximal pour le patient durant le sommeil, la conversation et, d’une manière générale, lors de tout mouvement mandibulaire.',
      'Les appuis (frontal et mentonnier) sont efficacement rembourrés ; leur liberté de mouvement induit une diminution des frottements contre les tissus et une absence d’irritation cutanée. Cette bonne acceptation de la part du patient rend très efficace cette option thérapeutique dans le traitement des classes III squelettiques en protractant le maxillaire tout en rétractant la mandibule. Il peut également servir à fermer les espaces et à corriger un articulé croisé antérieur.',
    ],
    more: 'Vous voulez en savoir plus sur le masque de protraction ?',
  },
  {
    slug: 'casques-high-pull-straps',
    name: 'Casques (High Pull straps)',
    image: shot('casques-high-pull-straps'),
    lead: ['Les deux composants du module se séparent en cas de traction excessive, évitant ainsi tout accident.'],
    more: 'Vous voulez en savoir plus sur les casques (High Pull straps) ?',
  },
  {
    slug: 'arcs-faciaux',
    name: 'Arcs faciaux',
    image: shot('arcs-faciaux'),
    lead: ['Ormco vous propose une vaste gamme d’arcs faciaux fabriqués avec sa nouvelle conception d’acier inoxydable.'],
    more: 'Vous voulez en savoir plus sur les arcs faciaux ?',
  },
  {
    slug: 'casques-faciaux',
    name: 'Casques faciaux',
    image: shot('casques-faciaux'),
    lead: ['Masque facial de protraction ajustable Ormco.'],
    more: 'Vous voulez en savoir plus sur les casques faciaux ?',
  },
  // Intra-oraux
  {
    slug: 'vectortas',
    name: 'VectorTAS',
    image: shot('vectortas'),
    lead: [
      'VectorTAS est un système coordonné de mini-vis, d’auxiliaires et d’instruments qui simplifient le traitement orthodontique. VectorTAS facilite plus que jamais la pose et l’utilisation de l’ancrage temporaire avec un contrôle, une efficacité et des soins sans équivalent.',
      'VectorTAS est l’unique système qui contienne une gamme complète de mini-vis et d’auxiliaires adaptés à l’orthodontie, rendant l’utilisation de l’ancrage temporaire facile, efficace et intuitif.',
    ],
    sections: [
      {
        title: 'Des mini-vis intelligentes',
        text: ['Le système VectorTAS est doté d’une gamme de mini-vis intelligentes qui offre résistance, stabilité, confort et excellence clinique :'],
        list: [
          'Auto forant et auto taraudant pour éviter le besoin pré-forage.',
          'Un pas de vis asymétrique améliorant la résistance à l’arrachement.',
          'Une tête en forme de double-delta brevetée pour plus de confort et d’alternatives de traitement',
          'Une garde sous tête importante pour prévenir l’hypertrophie des gencives',
        ],
      },
      {
        title: 'Le système VectorTAS permet de :',
        list: [
          'Réduire la demande d’ancrage, obtenir plus de contrôle',
          'Traiter des cas chirurgicaux sans chirurgie',
          'Éliminer les forces extra-orales, être moins dépendant de la coopération des patients',
          'Diminuer les durées de traitement',
          'Améliorer le confort du patient',
        ],
      },
    ],
    more: 'Vous voulez en savoir plus sur VectorTAS ?',
  },
  // Collage et scellement
  {
    slug: 'enlight',
    name: 'Enlight',
    image: shot('enlight'),
    lead: ['Dans son souci de fournir à l’orthodontiste les produits de collage plus avancés, Ormco s’est associé à Kerr, une société innovante leader des adhésifs dentaires.'],
    more: 'Vous voulez en savoir plus sur Enlight ?',
  },
  {
    slug: 'grengloo',
    name: 'Grengloo',
    image: shot('grengloo'),
    lead: [
      'Adhésif photopolymérisable spécifique pour brackets acier et titane incorporant une coloration réversible semblable au Blugloo. Le Grengloo offre également des propriétés de souplesse et de résistance mécanique pour une fiabilité de collage optimisée.',
    ],
    more: 'Vous voulez en savoir plus sur Grengloo ?',
  },
  {
    slug: 'blugloo',
    name: 'Blugloo',
    image: shot('blugloo'),
    lead: ['Adhésif chromatique photopolymérisable Blugloo. Bleu à température ambiante, il devient transparent à partir de 33°C. La couleur sur demande. Conçu pour les brackets esthétiques. Temps de manipulation allongé.'],
    more: 'Vous voulez en savoir plus sur Blugloo ?',
  },
  {
    slug: 'ortho-solo',
    name: 'Ortho Solo',
    image: shot('ortho-solo'),
    lead: [
      'L’Ortho solo, parfait complément des colles Ormco, a été développé avec le département R&D de Kerr. C’est à la fois un liant et un promoteur d’adhésion universel recommandé pour le collage vestibulaire et lingual. Il libère du fluor pour prévenir de la décalcification, repousse l’humidité et ne perle pas.',
    ],
    more: 'Vous voulez en savoir plus sur Ortho Solo ?',
  },
  {
    // The current site serves this product at /produits/1968/: the address is kept.
    slug: '1968',
    name: 'OptiBand™ Ultra',
    image: shot('optiband-ultra'),
    lead: [
      'Ce ciment mono-pâte photopolymérisable fluoré contient des « boosters » d’adhésion. Le système de seringue mono-pâte facilite la manipulation et évite les excédents. Ce produit peut être utilisé également pour faire des cales de surélévation.',
    ],
    more: 'Vous voulez en savoir plus sur OptiBand™ Ultra ?',
  },
  // Produits divers
  {
    slug: 'produits-divers',
    name: 'Produits divers',
    image: shot('produits-divers'),
    lead: ['Retrouvez nos produits divers dans le catalogue Ormco.'],
    galleryTitle: 'Au catalogue',
    gallery: [
      { src: '/img/products/divers/Pinces-Hu-Freidy-Pinces-AEZ-ETM-.png', caption: 'Pinces Hu-Friedy, pinces AEZ, ETM' },
      { src: '/img/products/divers/Cleat-lingual-a-coller-Ormco.png', caption: 'Cleat lingual à coller Ormco' },
      { src: '/img/products/divers/Stop-ouvert-a-sertir.png', caption: 'Stop ouvert à sertir' },
      { src: '/img/products/divers/Crochets-amovibles-et-Stops-Damon.png', caption: 'Crochets amovibles et stops Damon' },
      { src: '/img/products/divers/Crochet-a-sertir.png', caption: 'Crochet à sertir' },
      { src: '/img/products/divers/Tubes-coulissants-rectangulaires-avec-ou-sans-crochets.png', caption: 'Tubes coulissants rectangulaires avec ou sans crochets' },
      { src: '/img/products/divers/Power-Pin-.png', caption: 'Power Pin' },
      { src: '/img/products/divers/Fourreaux.png', caption: 'Fourreaux' },
      { src: '/img/products/divers/Coussinets.png', caption: 'Coussinets' },
      { src: '/img/products/divers/Jauge-etoile-copie.png', caption: 'Jauge étoile' },
      { src: '/img/products/divers/Plaque-noire-de-controle-pour-arcs.png', caption: 'Plaque noire de contrôle pour arcs' },
      { src: '/img/products/divers/Feuilles-ORMOTRACE-calques-pour-traces-cephalometriques.png', caption: 'Feuilles ORMOTRACE, calques pour tracés céphalométriques' },
    ],
    more: 'Vous voulez en savoir plus sur nos produits divers ?',
  },
];

/** The families of the current « Nos produits » page, in its order, with its sub-groups. */
export const CATEGORIES: Category[] = [
  {
    id: 'brackets',
    title: 'Brackets',
    image: '/img/home/brackets-listado-gamas-410x320-1.png',
    groups: [
      { title: 'Brackets autoligaturants', slugs: ['damon-ultima', 'damon-q2', 'damon-q', 'damon-clear2'] },
      { title: 'Brackets conventionnels', slugs: ['mini-diamond', 'orthos', 'orthos-mini-twin'] },
      { title: 'Brackets esthétiques', slugs: ['damon-clear2', 'stb-lingual', 'symetri-clear'] },
    ],
  },
  {
    id: 'tubes-molaires',
    title: 'Tubes molaires',
    image: '/img/home/TUBOS_MOLARES_listado-410x320-1.png',
    groups: [
      { title: 'Autoligaturant', slugs: ['snaplink', 'accent-mini'] },
      { title: 'Conventionnels', slugs: ['peerless', 'accent'] },
    ],
  },
  { id: 'bagues', title: 'Bagues', image: '/img/home/BANDAS_Y_CORONAS-410x320-1.png', groups: [{ slugs: ['washbon'] }] },
  {
    id: 'arcs-et-fils',
    title: 'Arcs et fils',
    image: '/img/home/arcos-dentales-2-410x320-1.png',
    groups: [{ slugs: ['smartarch', 'fils-et-arcs-copper-ni-ti', 'fils-et-arcs-ni-ti', 'fils-et-arcs-tma'] }],
  },
  {
    id: 'dispositifs',
    title: 'Appareils et dispositifs intra-extra oraux',
    image: '/img/home/DISPOSITIVOS_INTRA_EXTRA_listado-410x320-1.png',
    groups: [
      { title: 'Élastomères', slugs: ['elastiques', 'chainettes', 'ormolast', 'autres'] },
      { title: 'Extra-oraux', slugs: ['masque-de-protraction', 'casques-high-pull-straps', 'arcs-faciaux', 'casques-faciaux'] },
      { title: 'Intra-oraux', slugs: ['vectortas'] },
    ],
  },
  {
    id: 'collage',
    title: 'Collage et scellement',
    image: '/img/home/ADHESIVOS_Y_COMPOSITES_listado-410x320-1.png',
    groups: [{ slugs: ['enlight', 'grengloo', 'blugloo', 'ortho-solo', '1968'] }],
  },
  { id: 'divers', title: 'Produits divers', image: '/img/home/PRODUCTOS_HORIZON_listado_4-410x320-1.png', groups: [{ slugs: ['produits-divers'] }] },
];

export const PRODUCTS_INTRO =
  'Ormco met à votre disposition une gamme diversifiée de brackets, tubes et bagues dont les caractéristiques techniques vous permettent d’exercer un contrôle parfait du déroulement du traitement, en respectant les objectifs définis et en optimisant les résultats par rapport à vos prévisions. La gamme Ormco vous offre la possibilité de traiter l’intégralité des cas orthodontiques, quelle que soit la technique que vous avez choisie entre autres Damon, Roth, Tweed ou V-Slot.';

export const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug)!;

/** Where a product sits: its family and sub-group (the first one, for products listed twice). */
export const placeOf = (slug: string) => {
  for (const c of CATEGORIES) for (const g of c.groups) if (g.slugs.includes(slug)) return { category: c, group: g };
  throw new Error(`No category for ${slug}`);
};

/** « Nos produits phares » on the current home page. */
export const FEATURED = ['damon-ultima', 'damon-clear2', 'vectortas'].map(bySlug);
