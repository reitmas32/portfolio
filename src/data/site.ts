// Todo el contenido del portafolio vive aquí. Edita este archivo para actualizarlo.

export const site = {
  name: 'Rafael Zamora',
  shortName: 'Rafa',
  logo: { strong: 'rafa', light: 'zamora' },
  role: 'Software engineer y cofundador',
  tagline:
    'Adapto la forma de construir software a la nueva era de la IA: plataformas, CLIs e infraestructura que personas y agentes pueden operar con seguridad. Go, Python, Rust y TypeScript.',
  location: 'CDMX, México',
  // Deja vacío para ocultar el correo y que el formulario use solo LinkedIn.
  email: '',
  socials: [
    { label: 'GitHub', url: 'https://github.com/reitmas32', icon: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/rafaelzr', icon: 'linkedin' },
    { label: 'X / Twitter', url: 'https://twitter.com/rafazram', icon: 'x' },
  ],
} as const;

export const about = {
  headline: ['De escribir código', 'a construir empresas'],
  /** Lo que va entre **dobles asteriscos** se resalta. */
  paragraphs: [
    'Soy cofundador y líder técnico en **Foundathyon** y líder técnico en **Konectus**. Además, desde hace un par de años, junto con algunos amigos creamos **UniConHub**, donde buscamos formar una comunidad tecnológica para aprender y construir juntos.',
    'Durante años mi trabajo fue resolver problemas que alguien más ya había definido: APIs en **Go** y **Python**, sistemas de mensajería en tiempo real, servicios a escala en **Mercado Libre**. Ahí entendí que el buen código importa, pero que el impacto real se decide antes de escribir la primera línea: qué construir, para quién y por qué.',
    'Pasar de desarrollador a founder fue cambiar la pregunta de “¿cómo lo implemento?” a “¿qué problema vale la pena resolver?”. Hoy construyo empresas que quieren cambiar dos cosas: cómo se construye el software, y cómo las personas se relacionan con sus clientes.',
    'Sigo escribiendo código todos los días, pero ahora también diseño equipos, procesos y cultura. Y sigo creyendo lo mismo que al principio: lo realmente significativo se construye en equipo.',
  ],
  stats: [
    { value: '6+', label: 'años construyendo software' },
    { value: '70+', label: 'repos públicos' },
    { value: '2018', label: 'en GitHub desde' },
  ],
};

export type Project = {
  title: string;
  kicker: string;
  description: string;
  tech: string[];
  repo?: string;
  live?: string;
  year: number;
};

export const projects: Project[] = [
  {
    title: 'agentic-dokploy',
    kicker: 'CLI · Rust',
    description:
      'CLI security-first para que harnesses de IA operen Dokploy: lecturas redactadas, planes revisados y varias instancias.',
    tech: ['Rust', 'Docker'],
    repo: 'https://github.com/reitmas32/agentic-dokploy',
    year: 2026,
  },
  {
    title: 'keel',
    kicker: 'DevOps · TypeScript',
    description:
      'Versionado y despliegues a Dokploy condicionados al CI de GitHub. Si las pruebas no pasan, no se publica.',
    tech: ['TypeScript', 'GitHub Actions'],
    repo: 'https://github.com/reitmas32/keel',
    year: 2026,
  },
];

export const skills = [
  'Go',
  'Python',
  'Rust',
  'TypeScript',
  'C++',
  'Flutter',
  'React',
  'Astro',
  'FastAPI',
  'Django',
  'PostgreSQL',
  'Redis',
  'Docker',
  'AWS',
  'Terraform',
  'Linux',
  'Git',
  'GitHub',
] as const;

export type Experience = {
  period: string;
  title: string;
  company: string;
  mode?: string;
  current?: boolean;
  description: string;
  tags?: string[];
  /** Logros que se muestran en el diálogo al dar clic en la experiencia. */
  details?: string[];
  /** Ruta en /public al logo de la empresa; sin logo se muestran sus iniciales. */
  logo?: string;
};

export const experience: Experience[] = [
  {
    period: 'Actualidad',
    title: 'Cofundador y líder técnico',
    company: 'Foundathyon',
    logo: '/logos/foundathyon.png',
    current: true,
    description:
      'Plataforma para crear, desplegar y operar apps: despliegues, bases de datos administradas, autenticación (Accounts) y tareas programadas, lista para que la operen agentes de IA.',
    tags: ['Go', 'Plataforma', 'IA', 'TypeScript'],
    details: [
      'Arquitectura de despliegues master/runners con build en GitHub Actions y ruteo con Traefik.',
      'Bases de datos Postgres y MongoDB administradas, con backups y cuotas por plan.',
      'Accounts: identidad en Go con OAuth (Apple, Google), magic link, MFA con TOTP, RBAC y webhooks.',
      'CLI fdt y skills para que Claude Code y otros agentes desplieguen y diagnostiquen servicios; MCP Connect.',
      'Pagos y suscripciones, panel de administración, status page y auditoría de seguridad.',
    ],
  },
  {
    period: 'Feb 2026 — Hoy',
    title: 'Líder técnico',
    company: 'Konectus',
    logo: '/logos/konectus.svg',
    mode: 'Jornada completa · Remoto',
    current: true,
    description: 'Lidero la parte técnica de la startup: arquitectura, infraestructura de software y el equipo que la construye.',
    tags: ['Infraestructura', 'Liderazgo'],
    details: [
      'Multiconectores al CRM con un contrato común: WhatsApp Cloud API, Baileys, Instagram, Messenger, Telegram y Email.',
      'Alta de canales por RabbitMQ sin compartir tokens, webhooks firmados con HMAC, deduplicación y aislamiento por organización.',
      'message-dispatcher en Go: orquesta los mensajes entre conectores, core y bots.',
      'Agente de IA resiliente conectado a la API de Konectus: LLMs multi-proveedor, RAG con pgvector, workflows y memoria por contacto.',
    ],
  },
  {
    period: 'Nov 2025 — Ago 2026',
    title: 'Sr Software Engineer',
    company: 'Mercado Libre',
    logo: '/logos/mercadolibre.png',
    mode: 'Jornada completa · CDMX, remoto',
    description: 'Desarrollo de servicios backend en Go dentro de uno de los ecosistemas de e-commerce más grandes de Latinoamérica.',
    tags: ['Go', 'Java', 'MongoDB'],
    details: [
      'Servicios backend de alto tráfico en Go y Java con MongoDB.',
      'Mecanismos de resiliencia: reintentos con backoff, timeouts, circuit breakers y degradación controlada.',
      'Flujos de shadow testing para validar versiones nuevas con tráfico real.',
      'SDKs internos y herramientas de IA para el desarrollo con Claude Code; automatizaciones con n8n.',
      'Monitoreo con Datadog: métricas, trazas, dashboards y alertas.',
    ],
  },
  {
    period: 'Sep 2024 — Dic 2025',
    title: 'Software Engineer',
    company: 'Pepper',
    logo: '/logos/pepper.png',
    mode: 'Contrato temporal · CDMX, remoto',
    description:
      'Diseñé e implementé un sistema de mensajería instantánea en tiempo real con WebSockets y RabbitMQ, optimizando el uso de colas y garantizando la entrega confiable de mensajes en entornos distribuidos.',
    tags: ['Go', 'RabbitMQ', 'WebSockets', 'Embeddings'],
    details: [
      'Microservicios con arquitectura hexagonal y trazabilidad distribuida.',
      'Integración de reservas de vuelos y pagos con tarjeta, con reconciliación de transacciones.',
      'Búsqueda de históricos vía MCP y búsqueda de aeropuertos con embeddings.',
    ],
  },
  {
    period: 'Ago 2023 — Ago 2024',
    title: 'Backend Developer',
    company: 'Fairplay',
    logo: '/logos/fairplay.svg',
    mode: 'Jornada completa · CDMX, remoto',
    description: 'Backend Engineer Jr: desarrollo de soluciones tecnológicas para apoyar el crecimiento de la empresa.',
    tags: ['Python'],
    details: [
      'Core bancario para entradas de dinero y cálculo de pagos de préstamos.',
      'Integración con transferencias bancarias, tarjetas digitales (Pomelo) y el monolito interno.',
      'Impulsé comunidades de estudio de Go y Rust en el equipo.',
    ],
  },
  {
    period: 'Mar — Abr 2023',
    title: 'Instructor de Flutter',
    company: 'Facultad de Ingeniería, UNAM',
    logo: '/logos/unam.png',
    description: 'Curso básico de Flutter con tres proyectos: calculadora móvil, web personal y un clon de la interfaz de ChatGPT.',
    tags: ['Flutter'],
  },
];

export const nav = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Contacto', href: '#contacto' },
];
