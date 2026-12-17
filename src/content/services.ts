/**
 * The six service pages (French), verbatim from nexteratechno.com/offre/*.
 * Slugs are unchanged so existing links and search rankings keep working.
 * "Exemple type" scenarios are illustrative, as the terms of use state.
 */

import type { FaqItem } from "./site";

export interface ServiceStep {
  readonly title: string;
  readonly text: string;
}

export interface Service {
  readonly slug: string;
  readonly name: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly sub: string;
  readonly intro: string;
  readonly forYou: readonly string[];
  readonly steps: readonly ServiceStep[];
  readonly deliverables: readonly string[];
  readonly example: { readonly title: string; readonly text: string };
  readonly faq: readonly FaqItem[];
  /** Generated 3D object: voxels for agent work, layered plates for architecture. */
  readonly visual: string;
}

export const SERVICES: readonly Service[] = [
  {
    slug: "strategie-ia",
    name: "Stratégie & feuille de route IA",
    eyebrow: "Stratégie IA",
    title: "Savoir où l’IA vous fera gagner, avant d’investir.",
    sub: "Un diagnostic clair, des cas d’usage chiffrés, une feuille de route réaliste.",
    intro:
      "Nous partons de vos processus et de vos données, pas des outils. Ensemble, nous repérons les cas d’usage où l’IA apporte un gain mesurable, nous évaluons leur faisabilité et leurs risques, puis nous décidons quoi lancer en premier.",
    forYou: [
      "Vous voulez lancer l’IA sans savoir par où commencer.",
      "Vos équipes testent déjà des outils d’IA sans cadre commun.",
      "Votre direction attend un plan chiffré avant d’engager un budget.",
    ],
    steps: [
      { title: "Diagnostic de maturité", text: "Nous faisons le point sur vos processus, vos données, vos outils et les compétences de vos équipes." },
      { title: "Atelier cas d’usage", text: "Avec vos métiers, nous listons les tâches où l’IA peut faire gagner du temps, réduire les erreurs ou améliorer le service." },
      { title: "Priorisation", text: "Chaque cas d’usage est évalué selon sa valeur, sa faisabilité, son niveau de risque et les données disponibles." },
      { title: "Feuille de route et gouvernance", text: "Nous planifions les premiers projets, le budget, les rôles et les règles d’usage de l’IA dans votre organisation." },
    ],
    deliverables: [
      "Une cartographie des cas d’usage priorisés",
      "Une estimation des gains et des coûts par cas d’usage",
      "Une feuille de route sur 6 à 12 mois",
      "Une charte d’usage de l’IA pour vos équipes",
    ],
    example: {
      title: "Une PME de services qui veut alléger l’administratif.",
      text: "En quelques ateliers, l’équipe liste une dizaine de tâches candidates, en retient trois à fort gain et faible risque, puis lance un premier pilote sur le traitement des demandes clients.",
    },
    faq: [
      { q: "Faut-il des données parfaites pour commencer ?", a: "Non. Le diagnostic sert justement à savoir quelles données sont utilisables tout de suite et lesquelles demandent un travail préalable." },
      { q: "Combien de temps dure le cadrage ?", a: "Cela dépend de la taille de l’organisation et du nombre de métiers concernés. Nous fixons la durée ensemble lors du premier échange." },
      { q: "Êtes-vous liés à un éditeur ?", a: "Non. Nous recommandons la solution adaptée à votre besoin, à votre budget et à vos contraintes de données." },
    ],
    visual: "/img/obj/layers.webp",
  },
  {
    slug: "assistants-ia",
    name: "Assistants IA & IA générative",
    eyebrow: "Assistants IA",
    title: "Un assistant qui connaît vos documents et répond juste.",
    sub: "L’IA générative branchée sur vos connaissances internes, avec les sources citées.",
    intro:
      "Un assistant IA répond aux questions, rédige, résume et recherche dans vos documents. Nous le relions à vos bases de connaissances (procédures, contrats, catalogues, tickets) grâce à une architecture RAG, pour que chaque réponse s’appuie sur vos sources et les cite.",
    forYou: [
      "Vos équipes perdent du temps à chercher l’information.",
      "Votre support répond souvent aux mêmes questions.",
      "Vous voulez utiliser l’IA générative sans exposer vos données.",
    ],
    steps: [
      { title: "Choix du cas d’usage", text: "Assistant interne, support client ou aide à la rédaction : nous définissons le périmètre, les utilisateurs et les critères de qualité." },
      { title: "Préparation des connaissances", text: "Nous rassemblons, nettoyons et structurons vos documents pour que l’IA puisse les exploiter." },
      { title: "Conception de l’assistant", text: "Architecture RAG, choix du modèle, consignes, citation des sources et règles de confidentialité." },
      { title: "Mesure de la qualité", text: "Jeux de questions de test, suivi des réponses, retours des utilisateurs et améliorations continues." },
    ],
    deliverables: [
      "Un assistant intégré à vos outils (web, Teams, Slack ou intranet)",
      "Une base de connaissances indexée et tenue à jour",
      "Un suivi de la qualité des réponses",
      "Une documentation et une formation des utilisateurs",
    ],
    example: {
      title: "Un assistant pour l’équipe commerciale.",
      text: "Les commerciaux interrogent en langage naturel le catalogue, les conditions tarifaires et les fiches techniques. L’assistant répond en citant le document source, ce qui permet de vérifier en un clic.",
    },
    faq: [
      { q: "L’assistant peut-il inventer des réponses ?", a: "Le risque existe avec tout modèle. Nous le réduisons en obligeant l’assistant à s’appuyer sur vos documents, à citer ses sources et à dire quand il ne sait pas." },
      { q: "Où sont stockés nos documents ?", a: "Selon votre choix : dans votre cloud, chez un fournisseur que vous validez ou sur vos propres serveurs. Le point est tranché au cadrage." },
      { q: "Peut-il fonctionner en arabe, en français et en anglais ?", a: "Oui, les modèles récents sont multilingues. Nous testons la qualité dans chaque langue utile à vos équipes." },
    ],
    visual: "/img/obj/voxel-cube.webp",
  },
  {
    slug: "agents-ia",
    name: "Agents IA",
    eyebrow: "Agents IA",
    title: "Des agents qui exécutent les tâches, pas seulement des réponses.",
    sub: "Ils lisent, décident selon vos règles et agissent dans vos outils, sous contrôle humain.",
    intro:
      "Un agent IA va plus loin qu’un assistant : il enchaîne plusieurs étapes et utilise vos outils (messagerie, CRM, ERP, tableurs, API) pour accomplir une tâche. Nous concevons des agents qui suivent vos règles métier, demandent une validation humaine aux étapes sensibles et gardent une trace de chaque action.",
    forYou: [
      "Des tâches répétitives mobilisent vos équipes chaque jour.",
      "Vos processus passent par plusieurs outils qui ne communiquent pas.",
      "Vous voulez automatiser sans perdre le contrôle des décisions.",
    ],
    steps: [
      { title: "Analyse du processus", text: "Nous décrivons la tâche étape par étape, avec les décisions, les exceptions et les points où un humain doit valider." },
      { title: "Connexion aux outils", text: "Nous relions l’agent à vos applications par API ou par le protocole MCP, avec des droits limités au strict nécessaire." },
      { title: "Garde-fous", text: "Validation humaine, limites d’action, journal des opérations et gestion des erreurs sont prévus dès la conception." },
      { title: "Mise en service et suivi", text: "Pilote sur un périmètre réduit, mesure des résultats, puis extension progressive." },
    ],
    deliverables: [
      "Un agent en service sur un processus défini",
      "Des connexions sécurisées à vos outils",
      "Un journal de toutes les actions de l’agent",
      "Des indicateurs de temps gagné et de qualité",
    ],
    example: {
      title: "Un agent de traitement des demandes entrantes.",
      text: "L’agent lit les e-mails reçus, identifie le type de demande, récupère le dossier client dans le CRM, prépare une réponse et crée la tâche. Un collaborateur valide avant l’envoi.",
    },
    faq: [
      { q: "Quelle différence avec un assistant IA ?", a: "L’assistant répond. L’agent agit : il utilise vos outils pour accomplir une tâche de bout en bout, dans les limites que vous fixez." },
      { q: "Qui est responsable des décisions de l’agent ?", a: "Votre organisation. C’est pourquoi les étapes sensibles passent par une validation humaine et chaque action est tracée." },
      { q: "Faut-il changer nos logiciels ?", a: "Rarement. L’agent se connecte à vos outils existants par leurs API ou leurs connecteurs." },
    ],
    visual: "/img/obj/voxel-agent.webp",
  },
  {
    slug: "ia-agentique",
    name: "IA agentique",
    eyebrow: "IA agentique",
    title: "Plusieurs agents coordonnés pour automatiser un processus entier.",
    sub: "Rôles définis, orchestration et supervision : l’automatisation à l’échelle d’un flux métier.",
    intro:
      "L’IA agentique fait travailler ensemble plusieurs agents spécialisés : l’un collecte l’information, un autre l’analyse, un troisième prépare la décision ou l’action. Un orchestrateur répartit le travail et un humain supervise. Nous concevons ces systèmes pour des processus complets, avec des garde-fous à chaque étape.",
    forYou: [
      "Un processus de bout en bout mobilise plusieurs équipes et outils.",
      "Vous avez un premier agent et voulez passer à l’échelle.",
      "Vous avez besoin de traçabilité et de supervision sur l’automatisation.",
    ],
    steps: [
      { title: "Conception du système", text: "Découpage du processus en rôles, choix des agents, des outils et des points de contrôle humains." },
      { title: "Orchestration", text: "Coordination entre agents, mémoire partagée et gestion des erreurs." },
      { title: "Supervision et sécurité", text: "Tableau de bord, journal des décisions, limites de budget et d’action, alertes en cas d’anomalie." },
      { title: "Évaluation continue", text: "Tests de scénarios, mesure de la qualité et ajustement des agents dans le temps." },
    ],
    deliverables: [
      "Une architecture multi-agents documentée",
      "Un système orchestré en service",
      "Une console de supervision et un journal d’audit",
      "Un plan d’évaluation et d’amélioration",
    ],
    example: {
      title: "Un flux de réponse aux appels d’offres.",
      text: "Un agent lit le cahier des charges, un deuxième retrouve les références et documents internes utiles, un troisième rédige une première réponse. L’équipe commerciale relit, corrige et valide.",
    },
    faq: [
      { q: "L’IA agentique convient-elle à une PME ?", a: "Oui, si le processus est assez répétitif et coûteux. Nous commençons souvent par un seul agent, puis nous ajoutons des rôles quand le gain est démontré." },
      { q: "Comment garder le contrôle ?", a: "Chaque agent a un périmètre limité, les décisions importantes passent par un humain et l’ensemble est supervisé et tracé." },
      { q: "Quels outils utilisez-vous ?", a: "Nous choisissons selon le projet parmi les cadres de développement du marché et les plateformes des fournisseurs de modèles, sans dépendance imposée." },
    ],
    visual: "/img/obj/voxel-agentic.webp",
  },
  {
    slug: "deploiement",
    name: "IA locale, cloud ou hybride",
    eyebrow: "Déploiement",
    title: "Votre IA dans le cloud, sur vos serveurs, ou les deux.",
    sub: "Le bon choix dépend de vos données, de votre budget et de vos contraintes réglementaires.",
    intro:
      "Une IA peut tourner chez un fournisseur cloud, sur vos propres serveurs, ou combiner les deux. Le cloud permet de démarrer vite avec les modèles les plus avancés. Le local garde vos données chez vous. L’hybride réserve le local aux données sensibles. Nous vous aidons à choisir, puis nous mettons en place l’infrastructure.",
    forYou: [
      "Vos données sont sensibles ou soumises à des règles strictes.",
      "Vous voulez maîtriser vos coûts d’usage de l’IA dans le temps.",
      "Vous hésitez entre un service cloud et une installation interne.",
    ],
    steps: [
      { title: "Analyse des contraintes", text: "Sensibilité des données, réglementation, volumes, budget et compétences internes." },
      { title: "Choix de l’architecture", text: "Cloud, local ou hybride, avec une comparaison chiffrée des options." },
      { title: "Mise en place", text: "Configuration du cloud ou installation des serveurs et des modèles locaux, sécurité et gestion des accès." },
      { title: "Exploitation", text: "Supervision, mise à jour des modèles, maîtrise des coûts et documentation." },
    ],
    deliverables: [
      "Une recommandation d’architecture argumentée",
      "Une comparaison des coûts par option",
      "Une infrastructure IA opérationnelle et sécurisée",
      "Un guide d’exploitation pour vos équipes",
    ],
    example: {
      title: "Un cabinet qui traite des documents confidentiels.",
      text: "Les documents clients restent sur un serveur interne, traités par un modèle open source local. Les tâches sans données sensibles, comme la rédaction de contenus publics, passent par un modèle cloud plus puissant.",
    },
    faq: [
      { q: "Le local est-il moins performant ?", a: "Les modèles open source récents couvrent très bien de nombreuses tâches. Pour les plus complexes, les modèles frontière gardent une avance, d’où l’intérêt de l’hybride." },
      { q: "Quel matériel faut-il pour l’IA locale ?", a: "Cela dépend du modèle et du nombre d’utilisateurs. Nous dimensionnons le serveur, souvent équipé de cartes graphiques, au moment du cadrage." },
      { q: "Le cloud est-il compatible avec la loi 09-08 ?", a: "Cela dépend du fournisseur, du lieu de traitement et des transferts de données. Nous vérifions ces points avec vous et notre partenaire spécialisé." },
    ],
    visual: "/img/obj/layers-hybrid.webp",
  },
  {
    slug: "modeles",
    name: "Modèles open source & frontière",
    eyebrow: "Modèles d’IA",
    title: "Le bon modèle pour chaque tâche, sans dépendre d’un seul fournisseur.",
    sub: "Open source (Llama, Mistral, Qwen) ou frontière (GPT, Claude, Gemini) : nous comparons sur vos cas réels.",
    intro:
      "Les modèles frontière, proposés par OpenAI, Anthropic ou Google, sont les plus performants sur les tâches complexes et s’utilisent par API. Les modèles open source, comme Llama, Mistral ou Qwen, peuvent être installés chez vous, adaptés à votre métier et utilisés sans coût par requête. Nous testons les options sur vos propres données et construisons une architecture qui permet d’en changer.",
    forYou: [
      "Vous ne savez pas quel modèle choisir pour votre projet.",
      "Vous voulez réduire votre dépendance à un seul fournisseur.",
      "Vous avez besoin d’un modèle adapté à votre vocabulaire métier.",
    ],
    steps: [
      { title: "Banc d’essai", text: "Comparaison de plusieurs modèles sur vos cas d’usage réels : qualité, rapidité, coût et confidentialité." },
      { title: "Sélection", text: "Choix argumenté du ou des modèles, avec une solution de repli." },
      { title: "Adaptation", text: "Consignes, exemples et, si nécessaire, ajustement d’un modèle open source sur vos données." },
      { title: "Architecture ouverte", text: "Une couche d’accès commune qui permet de changer de modèle sans refaire l’application." },
    ],
    deliverables: [
      "Un comparatif des modèles sur vos cas d’usage",
      "Une recommandation de modèle par tâche",
      "Un modèle adapté, si le besoin le justifie",
      "Une architecture indépendante du fournisseur",
    ],
    example: {
      title: "Un service client qui combine deux modèles.",
      text: "Un modèle open source léger trie et classe les demandes à faible coût. Les cas complexes sont confiés à un modèle frontière. L’objectif : réduire le coût moyen par demande en réservant le modèle le plus puissant aux réponses difficiles.",
    },
    faq: [
      { q: "Open source veut-il dire gratuit ?", a: "Le modèle est libre d’utilisation selon sa licence, mais il faut une infrastructure pour le faire tourner. Le calcul du coût total fait partie de notre comparaison." },
      { q: "Les fournisseurs utilisent-ils nos données ?", a: "Les offres professionnelles des grands fournisseurs prévoient en général de ne pas entraîner leurs modèles sur vos données. Nous vérifions les conditions de chaque offre." },
      { q: "Peut-on changer de modèle plus tard ?", a: "Oui, c’est le but de l’architecture ouverte que nous mettons en place." },
    ],
    visual: "/img/obj/layers-models.webp",
  },
];

export function findService(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
