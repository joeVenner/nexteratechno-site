/**
 * All visible copy for the landing page (French, primary language of NET).
 * Source: the live site nexteratechno.com (extracted December 2026). Service
 * cards link to the service pages rebuilt here under the same slugs (SEO preserved).
 * Examples are illustrative, as the current terms of use state.
 */

export const SITE_URL = "https://www.nexteratechno.com";
export const CONTACT_EMAIL = "contact@nexteratechno.com";
export const INFO_EMAIL = "information@nexteratechno.com";

/** One label per intent, reused everywhere (nav, hero, footer). */
export const CTA_CONTACT = "Parler de votre projet";
export const CTA_OFFER = "Voir l’offre";

export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Offre", href: "/#offre" },
  { label: "Comprendre l’IA", href: "/#comprendre" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Approche", href: "/#approche" },
  { label: "FAQ", href: "/#faq" },
];

export const HERO = {
  eyebrow: "Conseil et ingénierie en intelligence artificielle",
  headlineStart: "L’IA qui",
  /** First word is the brand tagline; the others are the three autonomy verbs. */
  rollingWords: ["travaille.", "répond.", "agit.", "orchestre."],
  headlineEnd: "Sous votre contrôle.",
  sub: "Assistants, agents et systèmes agentiques, déployés en local, dans le cloud ou en hybride, sur vos données.",
} as const;

export interface RunStep {
  readonly label: string;
  readonly detail: string;
  readonly ms: number;
  readonly needsApproval?: boolean;
}

/** Illustrative scenario taken from the live site: a customer request, from e-mail to CRM. */
export const RUN_DEMO = {
  title: "Agent IA · Demandes entrantes",
  caption: "Exemple illustratif : traiter une demande client, de l’e-mail jusqu’au CRM.",
  steps: [
    { label: "Demande client reçue", detail: "E-mail · service commercial", ms: 900 },
    { label: "Contrat retrouvé dans vos documents", detail: "Clause 4.2 citée", ms: 1400 },
    { label: "Fiche client mise à jour", detail: "CRM · 3 champs", ms: 1100 },
    { label: "Réponse rédigée", detail: "Brouillon prêt", ms: 1300 },
    { label: "Validation humaine", detail: "En attente de votre accord", ms: 1800, needsApproval: true },
    { label: "Réponse envoyée", detail: "Action tracée", ms: 900 },
  ] satisfies readonly RunStep[],
} as const;

export interface ValueItem {
  readonly title: string;
  readonly text: string;
}

export const VALUES: readonly ValueItem[] = [
  { title: "Des gains mesurables", text: "Chaque projet part d’un cas d’usage et d’un indicateur de réussite." },
  { title: "Vos données protégées", text: "Local, cloud ou hybride, selon la sensibilité de vos données." },
  { title: "Indépendant des fournisseurs", text: "Le bon modèle pour chaque tâche, sans enfermement." },
];

export interface ToolLogo {
  readonly slug: string;
  readonly name: string;
}

export const TOOL_LOGOS: readonly ToolLogo[] = [
  { slug: "anthropic", name: "Anthropic" },
  { slug: "googlegemini", name: "Google Gemini" },
  { slug: "mistralai", name: "Mistral AI" },
  { slug: "meta", name: "Meta Llama" },
  { slug: "qwen", name: "Qwen" },
  { slug: "huggingface", name: "Hugging Face" },
  { slug: "ollama", name: "Ollama" },
  { slug: "vllm", name: "vLLM" },
  { slug: "langchain", name: "LangChain" },
  { slug: "nvidia", name: "NVIDIA" },
  { slug: "docker", name: "Docker" },
  { slug: "kubernetes", name: "Kubernetes" },
  { slug: "postgresql", name: "PostgreSQL" },
  { slug: "opentelemetry", name: "OpenTelemetry" },
];

export interface Door {
  readonly question: string;
  readonly title: string;
  readonly text: string;
  readonly href: string;
}

export const DOORS: readonly [Door, Door] = [
  {
    question: "Pas sûr de savoir par où commencer ?",
    title: "Stratégie & feuille de route IA",
    text: "Savoir où l’IA vous fera gagner, avant d’investir.",
    href: "/offre/strategie-ia/",
  },
  {
    question: "Vous savez ce que vous voulez construire ?",
    title: "Agents IA",
    text: "Des agents qui exécutent les tâches dans vos outils, avec validation humaine.",
    href: "/offre/agents-ia/",
  },
];

export const OFFER = {
  title: "Une offre IA complète.",
  titleAccent: "Du conseil à la mise en production.",
  intro: "Six expertises complémentaires pour passer de l’idée à une IA qui produit des résultats dans vos opérations.",
  services: {
    strategy: {
      title: "Stratégie & feuille de route IA",
      text: "Savoir où l’IA vous fera gagner, avant d’investir.",
      href: "/offre/strategie-ia/",
    },
    assistants: {
      title: "Assistants IA & IA générative",
      text: "Un assistant qui connaît vos documents et cite ses sources.",
      href: "/offre/assistants-ia/",
    },
    agents: {
      title: "Agents IA",
      text: "Des agents qui exécutent les tâches dans vos outils.",
      href: "/offre/agents-ia/",
    },
    agentic: {
      title: "IA agentique",
      text: "Plusieurs agents coordonnés sur un processus complet.",
      href: "/offre/ia-agentique/",
    },
    deployment: {
      title: "IA locale, cloud ou hybride",
      text: "Votre IA dans le cloud, sur vos serveurs, ou les deux.",
      href: "/offre/deploiement/",
    },
    models: {
      title: "Modèles open source & frontière",
      text: "Le bon modèle pour chaque tâche, sans dépendance.",
      href: "/offre/modeles/",
    },
  },
  assistantDemo: {
    question: "Quel est le délai de résiliation de notre contrat fournisseur ?",
    answer: "Trois mois avant l’échéance, par lettre recommandée.",
    source: "Contrat cadre 2025.pdf · p. 7, art. 12.3",
  },
  openModels: ["Llama", "Mistral", "Qwen", "Gemma"],
  frontierModels: ["GPT", "Claude", "Gemini"],
} as const;

export interface Level {
  readonly tag: string;
  readonly verb: string;
  readonly title: string;
  readonly text: string;
  readonly example: string;
  readonly image: string;
  readonly href: string;
}

export const LEVELS_INTRO = {
  eyebrow: "Comprendre l’IA",
  title: "Assistant, agent, IA agentique.",
  titleAccent: "Trois niveaux d’autonomie.",
  intro: "Ces termes désignent des usages différents. Les distinguer aide à choisir le bon niveau pour chaque besoin.",
} as const;

export const LEVELS: readonly Level[] = [
  {
    tag: "Niveau 1",
    verb: "Répondre",
    title: "Assistant IA",
    text: "Il répond aux questions, rédige et résume à partir de vos documents. Une personne décide quoi faire de sa réponse.",
    example: "Retrouver une clause dans vos contrats.",
    image: "/img/obj/voxel-cube.webp",
    href: "/offre/assistants-ia/",
  },
  {
    tag: "Niveau 2",
    verb: "Agir",
    title: "Agent IA",
    text: "Il enchaîne plusieurs étapes et utilise vos outils pour accomplir une tâche, avec une validation humaine aux moments clés.",
    example: "Traiter une demande client, de l’e-mail jusqu’au CRM.",
    image: "/img/obj/voxel-agent.webp",
    href: "/offre/agents-ia/",
  },
  {
    tag: "Niveau 3",
    verb: "Orchestrer",
    title: "IA agentique",
    text: "Plusieurs agents spécialisés se répartissent un processus complet. Un orchestrateur les coordonne, un humain supervise.",
    example: "Préparer la réponse à un appel d’offres.",
    image: "/img/obj/voxel-agentic.webp",
    href: "/offre/ia-agentique/",
  },
];

export interface ComparisonRow {
  readonly label: string;
  readonly left: string;
  readonly right: string;
}

export interface Comparison {
  readonly id: string;
  readonly tab: string;
  readonly leftTitle: string;
  readonly rightTitle: string;
  readonly rows: readonly ComparisonRow[];
  readonly href: string;
}

export const CHOICES_INTRO = {
  title: "Local ou cloud. Open source ou frontière.",
  titleAccent: "Deux choix qui comptent.",
  intro: "Nous vous aidons à trancher selon vos données, vos coûts et le niveau de performance attendu.",
  hybridTitle: "Souvent, la meilleure réponse combine les deux.",
  hybridText:
    "Les données sensibles sont traitées par un modèle local, le reste par un modèle cloud plus puissant. Une architecture ouverte permet de changer de modèle quand le marché évolue.",
} as const;

export const COMPARISONS: readonly Comparison[] = [
  {
    id: "where",
    tab: "Où tourne l’IA",
    leftTitle: "IA locale",
    rightTitle: "IA cloud",
    href: "/offre/deploiement/",
    rows: [
      { label: "Confidentialité", left: "Les données restent sur vos serveurs", right: "Données traitées chez le fournisseur, selon ses engagements" },
      { label: "Démarrage", left: "Serveur et installation à prévoir", right: "Rapide, sans infrastructure à gérer" },
      { label: "Coût", left: "Investissement initial, puis coût d’usage faible", right: "Paiement à l’usage, qui suit le volume" },
      { label: "Modèles", left: "Modèles open source", right: "Modèles open source et frontière" },
      { label: "Idéal pour", left: "Données sensibles, volumes réguliers", right: "Démarrer vite, tâches complexes" },
    ],
  },
  {
    id: "which",
    tab: "Quel modèle",
    leftTitle: "Modèles open source",
    rightTitle: "Modèles frontière",
    href: "/offre/modeles/",
    rows: [
      { label: "Exemples", left: "Llama, Mistral, Qwen, Gemma", right: "GPT (OpenAI), Claude (Anthropic), Gemini (Google)" },
      { label: "Performance", left: "Très bonne sur de nombreuses tâches courantes", right: "La plus élevée sur les tâches complexes" },
      { label: "Contrôle", left: "Installables chez vous et adaptables à votre métier", right: "Utilisés par API, selon les conditions du fournisseur" },
      { label: "Coût", left: "Pas de coût par requête, infrastructure à prévoir", right: "Coût par requête" },
      { label: "Idéal pour", left: "Confidentialité, maîtrise des coûts, personnalisation", right: "Raisonnement avancé, rédaction, analyse complexe" },
    ],
  },
];

export interface ExpertiseBlock {
  readonly title: string;
  readonly text: string;
  readonly tags: readonly string[];
}

export const EXPERTISE_INTRO = {
  title: "L’état de l’art de l’IA générative.",
  titleAccent: "Maîtrisé de bout en bout.",
  intro: "Un système d’IA fiable repose sur une ingénierie rigoureuse, pas seulement sur un modèle.",
} as const;

export const EXPERTISE: readonly ExpertiseBlock[] = [
  {
    title: "RAG avancé",
    text: "Des réponses ancrées dans vos sources, vérifiables et à jour. Nous allons au-delà de la simple recherche vectorielle pour maximiser le rappel et la précision.",
    tags: ["Recherche hybride BM25 et vecteurs", "Reranking cross-encoder", "Chunking sémantique", "GraphRAG", "RAG agentique", "Embeddings multilingues", "Citations ancrées"],
  },
  {
    title: "Modèles de langage (LLM)",
    text: "Le bon modèle pour chaque tâche, choisi sur des critères mesurés : qualité, latence, coût et confidentialité.",
    tags: ["Modèles frontière et open-weight", "Modèles de raisonnement", "Sorties structurées JSON Schema", "Routage multi-modèles", "Contexte long"],
  },
  {
    title: "Harness d’agents",
    text: "L’environnement d’exécution qui transforme un modèle en agent fiable : boucle de contrôle, outils, mémoire, permissions et reprise sur erreur.",
    tags: ["Boucle agentique ReAct", "Function calling", "Model Context Protocol (MCP)", "Ingénierie et compaction du contexte", "Sous-agents", "Exécution en bac à sable", "Validation humaine"],
  },
  {
    title: "Systèmes multi-agents",
    text: "Des agents spécialisés coordonnés sur un processus complet, avec des workflows durables et entièrement traçables.",
    tags: ["Orchestrateur et workers", "Planification et décomposition", "Protocole A2A", "Workflows durables", "Mémoire partagée"],
  },
  {
    title: "Adaptation des modèles",
    text: "Spécialiser un modèle à votre métier quand le prompt ne suffit plus, et l’optimiser pour un déploiement local.",
    tags: ["Fine-tuning LoRA et QLoRA", "Alignement DPO", "Distillation", "Quantification GGUF et AWQ", "Inférence vLLM et llama.cpp"],
  },
  {
    title: "Évaluation (evals)",
    text: "Ce qui n’est pas mesuré n’est pas maîtrisé. Chaque système est livré avec ses jeux de test et ses métriques de qualité.",
    tags: ["Jeux de référence métier", "LLM-as-a-judge", "Fidélité et pertinence du contexte", "Tests de régression", "Red teaming"],
  },
  {
    title: "Sécurité et garde-fous",
    text: "Une défense en profondeur contre les risques propres aux LLM et aux agents autonomes.",
    tags: ["Défense contre l’injection de prompt", "Moindre privilège sur les outils", "Masquage des données personnelles", "Garde-fous en entrée et en sortie", "OWASP Top 10 pour les LLM"],
  },
  {
    title: "LLMOps et observabilité",
    text: "Exploiter l’IA en production comme un service critique : traçabilité, coûts maîtrisés et amélioration continue.",
    tags: ["Traçage OpenTelemetry", "Coût et latence par requête", "Prompt caching", "Versionnage des prompts", "Suivi de la dérive"],
  },
];

export interface MethodStep {
  readonly verb: string;
  readonly subtitle: string;
  readonly text: string;
}

export const METHOD_INTRO = {
  title: "Une méthode en quatre étapes.",
  titleAccent: "De la valeur à chaque étape.",
  intro: "Nous avançons par livraisons courtes, pour que vous voyiez le résultat avant d’engager la suite.",
} as const;

export const METHOD: readonly MethodStep[] = [
  { verb: "Cadrer", subtitle: "Le bon problème", text: "Cas d’usage, données disponibles, indicateurs de réussite et risques." },
  { verb: "Prototyper", subtitle: "Une preuve rapide", text: "Un prototype testé sur vos vraies données, par vos utilisateurs." },
  { verb: "Industrialiser", subtitle: "Un service fiable", text: "Sécurité, intégration à vos outils, supervision et maîtrise des coûts." },
  { verb: "Transmettre", subtitle: "Des équipes autonomes", text: "Formation, documentation et accompagnement de vos équipes." },
];

export interface Commitment {
  readonly title: string;
  readonly text: string;
  readonly icon: "database" | "hand" | "scales" | "compass";
}

export const COMMITMENTS_INTRO = {
  title: "Nos engagements",
  intro: "Une IA utile est une IA en laquelle vos équipes, vos clients et vos autorités de contrôle peuvent avoir confiance.",
  frameworks: ["Loi 09-08", "CNDP", "RGPD", "AI Act européen"],
  partnerLabel: "Partenaire protection des données",
  partnerName: "HimaIA Consulting",
  partnerHref: "https://himaia.ma/",
} as const;

export const COMMITMENTS: readonly Commitment[] = [
  {
    icon: "database",
    title: "Vos données restent les vôtres.",
    text: "L’architecture et les fournisseurs sont choisis selon la sensibilité de vos données. Nous privilégions les offres qui excluent l’usage de vos données pour entraîner les modèles.",
  },
  {
    icon: "hand",
    title: "L’humain décide.",
    text: "Les agents agissent dans les limites que vous fixez. Les étapes sensibles passent par une validation humaine, et chaque action est tracée.",
  },
  {
    icon: "scales",
    title: "Conformité intégrée.",
    text: "Nous tenons compte de la loi marocaine 09-08 et des exigences de la CNDP, ainsi que du RGPD et du règlement européen sur l’IA lorsqu’ils s’appliquent.",
  },
  {
    icon: "compass",
    title: "Indépendance.",
    text: "Nous recommandons la solution adaptée à votre besoin, sans engagement envers un éditeur ou un fournisseur de modèles.",
  },
];

export interface FaqItem {
  readonly q: string;
  readonly a: string;
}

export const FAQ: readonly FaqItem[] = [
  { q: "Par où commencer avec l’IA ?", a: "Par un échange sur vos processus et vos priorités. Nous identifions ensemble un premier cas d’usage à gain rapide et à faible risque, puis nous le testons sur vos données." },
  { q: "Quelle différence entre un assistant, un agent et l’IA agentique ?", a: "L’assistant répond, l’agent agit dans vos outils, l’IA agentique coordonne plusieurs agents sur un processus complet. Le bon niveau dépend de la tâche et du contrôle souhaité." },
  { q: "Qu’est-ce que le RAG ?", a: "Le RAG (Retrieval-Augmented Generation) consiste à retrouver dans vos documents les passages pertinents avant de générer la réponse. Le modèle répond à partir de vos sources et les cite, sans que vos données soient intégrées au modèle lui-même." },
  { q: "Qu’est-ce qu’un harness d’agent ?", a: "C’est l’infrastructure logicielle autour du modèle : la boucle qui l’exécute, les outils qu’il peut utiliser, la gestion de son contexte et de sa mémoire, ses permissions et les points de validation humaine. La fiabilité d’un agent dépend autant de son harness que du modèle." },
  { q: "Faut-il entraîner un modèle sur nos données ?", a: "Rarement en premier. Le RAG et une bonne ingénierie du contexte couvrent la plupart des besoins. Le fine-tuning se justifie pour un format, un style ou un vocabulaire très spécifique, ou pour réduire le coût d’un modèle local." },
  { q: "Nos données sont-elles en sécurité ?", a: "Le choix entre local, cloud et hybride se fait selon la sensibilité de vos données. Les accès sont limités au nécessaire, tracés et documentés." },
  { q: "Travaillez-vous avec les PME ?", a: "Oui. Nous adaptons le périmètre et le budget à la taille de votre organisation, en commençant par un projet ciblé." },
  { q: "Travaillez-vous à distance ?", a: "Oui. Les ateliers peuvent se tenir sur place ou en visioconférence, en français ou en anglais." },
];

export const CONTACT = {
  eyebrow: "Contact",
  title: "Parlons de",
  titleAccent: "votre projet IA.",
  intro: "Décrivez votre besoin en quelques lignes. Nous revenons vers vous pour fixer un premier échange.",
  projectLabel: "Pour un projet",
  otherLabel: "Pour toute autre question",
  subjects: [
    "Stratégie et feuille de route IA",
    "Assistant IA",
    "Agent IA",
    "IA agentique",
    "Déploiement local, cloud ou hybride",
    "Choix de modèles",
    "Autre sujet",
  ],
  submit: "Envoyer ma demande",
  sending: "Envoi en cours…",
  success: "Merci, votre demande est envoyée. Nous revenons vers vous rapidement.",
  failure: `L’envoi n’a pas abouti. Vous pouvez nous écrire à ${CONTACT_EMAIL}.`,
  mailto: "Votre messagerie s’ouvre avec votre demande. Il vous reste à l’envoyer.",
  consent:
    "J’accepte que ces informations soient utilisées pour répondre à ma demande, comme décrit dans la politique de confidentialité.",
} as const;

export const FOOTER = {
  tagline: "Conseil et ingénierie en intelligence artificielle.",
  company: [
    { label: "Notre approche", href: "/#approche" },
    { label: "Nos engagements", href: "/#engagements" },
    { label: "Questions fréquentes", href: "/#faq" },
    { label: "Contact", href: "/#contact" },
  ],
  legal: [
    { label: "Mentions légales", href: "/mentions-legales/" },
    { label: "Politique de confidentialité", href: "/confidentialite/" },
    { label: "Conditions d’utilisation", href: "/conditions-utilisation/" },
    { label: "Politique de cookies", href: "/cookies/" },
  ],
  copyright: "© 2026 Next Era Technologies. Tous droits réservés.",
} as const;
