export interface Article {
  id: number
  slug: string
  badge: "Astuce" | "Construction"
  badgeColor: string
  title: string
  excerpt: string
  image: string
  date: string
  readTime: string
  author: string
  content: string // HTML string
}

export const articles: Article[] = [
  {
    id: 1,
    slug: "bonnes-pratiques-travaux-genie-civil",
    badge: "Astuce",
    badgeColor: "bg-[#2EAA2E] text-white",
    title: "Les bonnes pratiques pour réussir vos travaux de génie civil",
    excerpt:
      "De la préparation du terrain à la réception du chantier, chaque étape d'un projet de génie civil demande rigueur et méthode. Voici les clés d'une réalisation réussie.",
    image: "/images/image_acceuil1.png",
    date: "10 Mars 2025",
    readTime: "12 min",
    author: "Équipe INNOV-BTP",
    content: `
      <p>Un chantier de génie civil réussi repose sur une chaîne d'actions précises et coordonnées. De nombreux projets accumulent les retards et les surcoûts non pas par manque de moyens, mais par absence de méthode. Chez INNOV-BTP SARL, nous avons capitalisé des années d'expérience pour établir les pratiques qui font la différence.</p>

      <h2>1. L'étude de sol : une étape non négociable</h2>
      <p>Avant de poser la première pierre, une étude géotechnique du terrain est indispensable. Elle permet d'identifier la nature du sol, sa capacité portante et les risques d'instabilité. Beaucoup de maîtres d'ouvrage font l'impasse sur cette étape pour économiser du temps et de l'argent — et se retrouvent face à des fondations inadaptées, des fissurations prématurées ou des effondrements partiels.</p>
      <p>En Afrique centrale, les sols latéritiques, argileux ou remaniés sont fréquents et nécessitent des techniques de fondation spécifiques. Une étude géotechnique coûte une fraction du budget total, mais elle peut vous éviter des réparations qui dépassent parfois le coût de la construction initiale.</p>

      <h2>2. La planification rigoureuse du chantier</h2>
      <p>Un planning de chantier bien construit identifie les tâches critiques, leurs dépendances et les ressources nécessaires. La méthode du chemin critique (CPM) permet de visualiser les séquences d'activités dont le retard impacte directement la date de livraison finale.</p>
      <p>Prévoyez également des marges de sécurité réalistes pour les intempéries, les délais d'approvisionnement et les imprévus techniques. Un planning trop optimiste est pire qu'une absence de planning : il crée une fausse sécurité.</p>

      <h2>3. Le contrôle qualité à chaque phase</h2>
      <p>Le contrôle qualité ne se fait pas uniquement à la réception des travaux. Il doit être intégré à chaque phase : vérification des matériaux à la livraison, contrôle des ferraillages avant coulage du béton, essais de compactage des remblais, tests de résistance du béton durci.</p>
      <p>Documentez chaque contrôle avec des fiches signées. Cette traçabilité vous protège en cas de litige et témoigne du sérieux de votre démarche qualité auprès de vos clients.</p>

      <h2>4. La gestion des approvisionnements</h2>
      <p>La rupture de stock d'un matériau clé peut immobiliser tout un chantier pendant des jours. Anticipez vos besoins en établissant un plan d'approvisionnement synchronisé avec votre planning. Identifiez plusieurs fournisseurs pour chaque matériau critique et négociez des délais de livraison garantis.</p>

      <h2>INNOV-BTP, votre partenaire de bout en bout</h2>
      <p>Chez INNOV-BTP SARL, nous prenons en charge la coordination complète de vos projets de génie civil : de l'étude de faisabilité à la réception finale, en passant par le suivi de chantier quotidien. Contactez-nous pour discuter de votre projet.</p>
    `,
  },
  {
    id: 2,
    slug: "eco-construction-afrique-emergente",
    badge: "Construction",
    badgeColor: "bg-[#F5C518] text-[#0D1B2A]",
    title: "Éco-construction : bâtir durablement pour l'Afrique de demain",
    excerpt:
      "L'éco-construction n'est plus un luxe réservé aux pays développés. En Afrique, elle représente une opportunité économique et écologique majeure. INNOV-BTP vous explique comment.",
    image: "/images/image_acceuil2.png",
    date: "25 Fév. 2025",
    readTime: "10 min",
    author: "Équipe INNOV-BTP",
    content: `
      <p>Le secteur de la construction est responsable de près de 40 % des émissions mondiales de CO₂. En Afrique, où les besoins en logements et en infrastructures explosent, la question de bâtir de manière durable est plus urgente que jamais. L'éco-construction offre une réponse concrète et économiquement viable.</p>

      <h2>Qu'est-ce que l'éco-construction ?</h2>
      <p>L'éco-construction englobe l'ensemble des techniques et matériaux visant à réduire l'impact environnemental d'un bâtiment sur toute sa durée de vie : conception, réalisation, usage et démolition. Elle intègre l'efficacité énergétique, l'utilisation de matériaux locaux et recyclés, la gestion de l'eau et la réduction des déchets de chantier.</p>

      <h2>Les matériaux locaux : un atout majeur</h2>
      <p>Le recours aux matériaux locaux — briques de terre compressée (BTC), bois certifié, pierre volcanique — réduit considérablement l'empreinte carbone liée au transport et stimule l'économie locale. La brique de terre compressée, par exemple, offre d'excellentes performances thermiques, réduisant naturellement les besoins en climatisation.</p>

      <h2>L'orientation bioclimatique des bâtiments</h2>
      <p>En zone tropicale, l'orientation d'un bâtiment est déterminante. Une conception bioclimatique bien pensée — protection solaire par des débords de toiture, ventilation naturelle traversante, végétalisation des façades — peut réduire de 30 à 50 % les besoins en énergie d'un bâtiment.</p>

      <h2>La gestion de l'eau</h2>
      <p>La collecte des eaux pluviales, le traitement et la réutilisation des eaux grises, et les installations sanitaires économes sont des solutions accessibles qui réduisent drastiquement la consommation d'eau potable. Dans un contexte de stress hydrique croissant, ces solutions ne sont plus optionnelles.</p>

      <h2>L'engagement d'INNOV-BTP pour une construction responsable</h2>
      <p>INNOV-BTP SARL intègre les principes de l'éco-construction dans tous ses projets. Nous conseillons nos clients sur les choix de matériaux durables et les solutions techniques adaptées au contexte local. Construire durablement, c'est notre engagement pour une Afrique émergente et résiliente.</p>
    `,
  },
  {
    id: 3,
    slug: "preparer-dossier-appel-offres-btp",
    badge: "Astuce",
    badgeColor: "bg-[#2EAA2E] text-white",
    title: "Comment préparer un dossier d'appel d'offres BTP gagnant ?",
    excerpt:
      "Un dossier d'appel d'offres bien monté peut faire la différence entre décrocher un marché ou passer à côté. Voici la méthode INNOV-BTP pour maximiser vos chances.",
    image: "/images/image_acceuil3.png",
    date: "12 Janv. 2025",
    readTime: "14 min",
    author: "Équipe INNOV-BTP",
    content: `
      <p>Dans le secteur BTP, décrocher un marché public ou privé passe souvent par la qualité du dossier d'appel d'offres. Un excellent prix ne suffit pas si le dossier technique est incomplet ou mal structuré. Chez INNOV-BTP SARL, le montage des offres fait partie de nos services phares.</p>

      <h2>Analyser minutieusement le dossier de consultation</h2>
      <p>Avant de rédiger une ligne, lisez intégralement le Dossier de Consultation des Entreprises (DCE). Identifiez les critères de sélection et leurs pondérations : prix, délais, références, capacités techniques et financières. C'est la carte du territoire — chaque partie de votre offre doit y répondre explicitement.</p>

      <h2>Structurer votre offre technique</h2>
      <p>L'offre technique doit démontrer votre compréhension du projet et la pertinence de votre approche. Elle comprend généralement : la méthodologie d'exécution, le planning détaillé, les moyens humains et matériels mobilisés, et les références de chantiers similaires. Soyez précis et concret — les comités de dépouillement apprécient les offres qui prouvent que vous avez réellement réfléchi au projet.</p>

      <h2>Préparer une offre financière solide</h2>
      <p>Le prix doit être compétitif sans être sacrifié. Analysez vos coûts réels : main-d'œuvre, matériaux, matériel, sous-traitance, frais généraux et bénéfice. Une offre anormalement basse éveille la méfiance des acheteurs et vous expose à des pertes financières sur le chantier.</p>

      <h2>Soigner les pièces administratives</h2>
      <p>Un dossier incomplet peut entraîner le rejet pur et simple de votre offre, même si elle est techniquement et financièrement excellente. Préparez une checklist des documents requis : attestations fiscales, quitus de la CNPS, assurances, statuts, capacité bancaire. Vérifiez les dates de validité de chaque document.</p>

      <h2>INNOV-BTP vous accompagne</h2>
      <p>Notre équipe spécialisée prend en charge le montage complet de vos offres : analyse du DCE, rédaction technique, chiffrage et constitution du dossier administratif. Nous avons contribué à remporter de nombreux marchés pour nos clients grâce à cette approche rigoureuse.</p>
    `,
  },
  {
    id: 4,
    slug: "choisir-materiaux-construction-cameroun",
    badge: "Construction",
    badgeColor: "bg-[#F5C518] text-[#0D1B2A]",
    title: "Choisir les bons matériaux de construction au Cameroun",
    excerpt:
      "Qualité, disponibilité, coût et durabilité : comment faire le bon choix entre les matériaux disponibles sur le marché local ? Notre guide complet pour maîtres d'ouvrage.",
    image: "/images/image_acceuil4.png",
    date: "5 Déc. 2024",
    readTime: "11 min",
    author: "Équipe INNOV-BTP",
    content: `
      <p>Le choix des matériaux de construction conditionne la qualité, la durabilité et le coût d'un bâtiment. Au Cameroun, le marché offre à la fois des matériaux importés et des matériaux locaux, avec des écarts de qualité importants selon les fournisseurs. Voici comment naviguer dans cette offre avec discernement.</p>

      <h2>Le ciment : bien lire les spécifications</h2>
      <p>Tous les ciments ne se valent pas. Le ciment CPJ 35 est adapté aux travaux courants, tandis que le CEM II/B-P 42,5 est recommandé pour les ouvrages structurels importants. Vérifiez systématiquement la classe de résistance et la date de fabrication — un ciment stocké plus de 3 mois perd une partie de ses caractéristiques mécaniques.</p>

      <h2>Les aciers de construction</h2>
      <p>Exigez des barres d'acier certifiées aux normes en vigueur. Les aciers non conformes — souvent plus fins que leur diamètre nominal — peuvent compromettre la résistance de vos structures en béton armé. Demandez les certificats de conformité à vos fournisseurs et faites réaliser des tests de traction en cas de doute.</p>

      <h2>Les matériaux locaux à valoriser</h2>
      <p>La brique de terre compressée (BTC) offre une excellente isolation thermique et une faible empreinte carbone. Le bois local certifié est une alternative solide pour les charpentes et les menuiseries. Ces matériaux, quand ils sont correctement mis en œuvre, offrent des performances comparables aux matériaux importés pour un coût souvent inférieur.</p>

      <h2>Le conseil INNOV-BTP</h2>
      <p>Notre équipe technique vous accompagne dans la sélection des matériaux adaptés à chaque type de projet, en tenant compte des contraintes locales, du budget et des objectifs de durabilité. N'hésitez pas à nous consulter avant de vous lancer dans vos achats.</p>
    `,
  },
  {
    id: 5,
    slug: "etapes-rehabilitation-batiment-reussie",
    badge: "Astuce",
    badgeColor: "bg-[#2EAA2E] text-white",
    title: "Les étapes clés d'une réhabilitation de bâtiment réussie",
    excerpt:
      "Rénover un bâtiment existant demande autant de soin que construire du neuf. Un diagnostic précis et une planification rigoureuse sont indispensables pour éviter les mauvaises surprises.",
    image: "/images/image_acceuil.png",
    date: "18 Nov. 2024",
    readTime: "13 min",
    author: "Équipe INNOV-BTP",
    content: `
      <p>La réhabilitation d'un bâtiment est souvent perçue comme plus simple qu'une construction neuve. C'est une erreur fréquente. Rénover implique de composer avec l'existant, ses incertitudes et ses contraintes spécifiques. Une réhabilitation réussie commence par une démarche méthodique.</p>

      <h2>Le diagnostic technique préalable</h2>
      <p>Avant tout travaux, un diagnostic complet s'impose : état structurel (fondations, murs porteurs, planchers), état des réseaux (électricité, plomberie, évacuations), présence de matériaux dangereux (amiante, plomb), et état de l'enveloppe (toiture, façades, menuiseries). Ce diagnostic conditionne l'ensemble des décisions techniques et financières qui suivront.</p>

      <h2>Définir clairement les objectifs de la réhabilitation</h2>
      <p>Remise aux normes ? Amélioration du confort thermique ? Extension de la surface ? Changement d'usage ? Les objectifs déterminent les interventions nécessaires. Un programme précis évite les dérives de périmètre — l'une des principales causes de dépassement budgétaire dans les opérations de réhabilitation.</p>

      <h2>L'ordre des travaux</h2>
      <p>La séquence des interventions est critique. On commence par les travaux structurels (confortement de fondations, traitement de fissures), puis les travaux de gros œuvre (toiture, façades), et enfin les travaux de second œuvre (réseaux, isolation, finitions). Inverser cet ordre peut contraindre à démolir des travaux neufs pour accéder à des problèmes structurels sous-jacents.</p>

      <h2>INNOV-BTP, expert en réhabilitation</h2>
      <p>Notre équipe maîtrise l'ensemble des techniques de réhabilitation et de restructuration de bâtiments. De l'audit initial au suivi de chantier, nous vous accompagnons pour redonner vie à votre bâtiment en toute sécurité et dans le respect de votre budget.</p>
    `,
  },
  {
    id: 6,
    slug: "securite-chantiers-btp-obligations-pratiques",
    badge: "Construction",
    badgeColor: "bg-[#F5C518] text-[#0D1B2A]",
    title: "Sécurité sur les chantiers BTP : obligations et bonnes pratiques",
    excerpt:
      "Les accidents de chantier sont évitables. Un dispositif de prévention rigoureux protège vos équipes, réduit les responsabilités et améliore la productivité. Tour d'horizon des essentiels.",
    image: "/images/image_acceuil1.png",
    date: "2 Oct. 2024",
    readTime: "9 min",
    author: "Équipe INNOV-BTP",
    content: `
      <p>Le secteur BTP est l'un des plus accidentogènes. Chutes de hauteur, écrasements, électrisations — les risques sont nombreux et souvent mortels. Au-delà des obligations légales, la sécurité est un investissement : un chantier sans accident est un chantier plus productif et plus rentable.</p>

      <h2>Les équipements de protection individuelle (EPI)</h2>
      <p>Casque, chaussures de sécurité, gilet haute visibilité, harnais pour les travaux en hauteur : les EPI sont la dernière ligne de défense contre les accidents. Ils doivent être fournis par l'employeur, adaptés aux tâches réalisées et en bon état. Un EPI mal entretenu ou inadapté peut s'avérer inutile ou dangereux.</p>

      <h2>La protection collective</h2>
      <p>Avant les EPI, privilégiez la protection collective : garde-corps pour les travaux en hauteur, balisage et signalisation du chantier, étaiement des tranchées, filets de protection. Ces dispositifs protègent l'ensemble des intervenants, y compris les visiteurs et le personnel de coordination.</p>

      <h2>Le plan de prévention</h2>
      <p>Pour tout chantier d'une certaine importance, un Plan Général de Coordination Sécurité et Protection de la Santé (PGCSPS) doit être établi. Il identifie les risques liés à chaque phase des travaux et les mesures de prévention associées. Ce document engage la responsabilité du maître d'ouvrage et de l'entreprise principale.</p>

      <h2>La formation et la sensibilisation des équipes</h2>
      <p>Les accidents surviennent souvent par méconnaissance des risques ou par routine. Des sessions régulières de sensibilisation aux risques spécifiques du chantier, des quarts d'heure sécurité en début de journée et des exercices d'évacuation maintiennent la vigilance de toutes les équipes.</p>

      <h2>La démarche sécurité d'INNOV-BTP</h2>
      <p>Chez INNOV-BTP SARL, la sécurité n'est pas une contrainte réglementaire — c'est une valeur fondamentale. Nous intégrons les dispositifs de prévention dès la phase de conception et formons systématiquement nos équipes aux risques spécifiques de chaque chantier.</p>
    `,
  },
]
