import type { Locale } from '../i18n/index';

/**
 * Visual narrative for case studies (brief §3.5): 01 Hero → 02 Punto de partida → 03 Decisión de producto →
 * 04 Así se vive → 05 Tecnología → 06 Siguiente proyecto. Headings come from Oscar's mockups (#37, #93, #65, #11, #46, #68);
 * every factual sentence comes from the published case (src/data/cases.ts) or from Oscar's confirmations
 * (stack NestJS · PostgreSQL · Hetzner · Coolify, 28 nov 2026). No metrics.
 * Owner panel: real captures of a test owner account (Oscar, 28 nov 2026), only the mouse pointer covered.
 * Not published on purpose: PostGIS and Cloudflare (in mockup #46, not confirmed), «En desarrollo» (prod: in operation).
 */
export interface Narrative {
  tagline: string; kicker: string;
  heroFacts: [string, string][]; explore: string; visit: string;
  start: { eyebrow: string; h2a: string; h2b: string; body: string; sides: { label: string; title: string; desc: string }[]; closeA: string; closeB: string };
  product: { eyebrow: string; h2a: string; h2b: string; body: string; cards: { label: string; desc: string }[]; points: { title: string; desc: string }[]; model: string };
  live: { eyebrow: string; h2a: string; h2b: string; body: string; tab: string; screens: string[]; caption: string; tabsLabel: string; ownerTab: string; ownerBody: string; ownerScreens: string[]; ownerCaption: string };
  tech: { eyebrow: string; h2a: string; h2b: string; body: string; items: { name: string; role: string; desc: string }[]; infraLabel: string; infra: string[]; result: string; stores: string };
  next: { eyebrow: string; h2a: string; h2b: string; label: string; slug: string; open: string; yoursEyebrow: string; yoursA: string; yoursB: string };
}

export const narratives: Record<string, Record<Locale, Narrative>> = {
  conectaplay: {
    es: {
      tagline: 'La cancha también se organiza.', kicker: 'Nuestra plataforma para complejos deportivos.',
      heroFacts: [['Tipo', 'Producto propio'], ['Área', 'Plataforma deportiva'], ['Estado', 'En operación']],
      explore: 'Explorar el caso', visit: 'Visitar ConectaPlay',
      start: {
        eyebrow: 'El punto de partida', h2a: 'El partido empieza antes de pisar', h2b: 'la cancha.',
        body: 'En muchos complejos, las reservas, los pagos y la disponibilidad se manejan a mano, por WhatsApp o en un cuaderno: decenas de mensajes para armar un partido, cobros en efectivo, cruces de horario y canchas vacías sin aviso.',
        sides: [
          { label: 'Jugadores', title: 'Querer jugar no siempre significa encontrar dónde.', desc: 'Descubrir partidos, conocer los cupos disponibles y decidir cómo participar.' },
          { label: 'Propietarios', title: 'Tener una cancha también implica organizar su disponibilidad.', desc: 'Presentar espacios, horarios, condiciones y precios de manera clara.' },
        ],
        closeA: 'La oportunidad no estaba en resolver cada necesidad por separado.', closeB: 'Estaba en conectarlas.',
      },
      product: {
        eyebrow: 'Decisión de producto', h2a: 'Dos necesidades.', h2b: 'Una misma experiencia.',
        body: 'ConectaPlay conecta a jugadores de fútbol (5v5, 7v7) y voleibol con canchas cercanas. Los jugadores encuentran partidos, se unen y pagan desde el celular; los dueños publican su cancha, sus precios y su disponibilidad.',
        cards: [
          { label: 'Jugadores', desc: 'Búsqueda de partidos por mapa o lista, filtros por deporte, hora y formato, pago en la app y confirmación inmediata.' },
          { label: 'Propietarios', desc: 'Publicación de la cancha con fotos, precios y disponibilidad; los jugadores se inscriben y pagan solos. Panel con partidos, ingresos, ocupación y agenda digital.' },
        ],
        points: [
          { title: 'Recorridos diferenciados', desc: 'Cada tipo de usuario tiene las herramientas de lo que necesita hacer.' },
          { title: 'Información relacionada', desc: 'Canchas, partidos y jugadores forman parte del mismo modelo.' },
          { title: 'Procesos claros', desc: 'Descubrir, inscribirse, pagar y administrar siguen pasos simples.' },
        ],
        model: 'Modelo publicado sin mensualidad: una comisión por partido cobrado.',
      },
      live: {
        eyebrow: 'El trabajo en acción', h2a: 'Así se vive', h2b: 'ConectaPlay.',
        body: 'Pantallas reales de app.conectaplay.co. Jugadores: del primer contacto al detalle de un partido.',
        tab: 'Jugadores',
        screens: ['Encuentra tu próximo partido', 'Detalle del partido: cancha, precio, fecha y cupos', 'Ubicación, organizador y política de cancelación'],
        caption: 'Capturas reales de la app (cuenta de jugador).',
        tabsLabel: 'Vistas de la app', ownerTab: 'Propietarios',
        ownerBody: 'Pantallas reales del panel de propietario: los lugares, sus espacios, la tarifa de cada espacio y el historial de partidos.',
        ownerScreens: ['Mis lugares: la cancha y sus espacios', 'Mis espacios: deporte, amenidades y precio por hora', 'Mi espacio: tarifa, estimado por jugador y «Crear partido»', 'Historial de partidos'],
        ownerCaption: 'Capturas reales de la app (cuenta de propietario de prueba).',
      },
      tech: {
        eyebrow: 'Tecnología', h2a: 'La tecnología que lo hace', h2b: 'posible.',
        body: 'Una base elegida para conectar la experiencia de usuario, la lógica del negocio y los pagos.',
        items: [
          { name: 'Ionic + Angular', role: 'Frontend', desc: 'App que hoy se ofrece como web app en app.conectaplay.co: funciona en el navegador del celular, sin descargar nada.' },
          { name: 'NestJS', role: 'Backend', desc: 'Backend de la plataforma.' },
          { name: 'PostgreSQL', role: 'Datos', desc: 'Base de datos de la plataforma.' },
          { name: 'Wompi', role: 'Pagos', desc: 'Pagos integrados en la app.' },
          { name: 'Astro', role: 'Landing', desc: 'Landing en conectaplay.co, rápida e indexable.' },
        ],
        infraLabel: 'Infraestructura', infra: ['Hetzner', 'Coolify'],
        result: 'Hoy está en operación en app.conectaplay.co, con Villavicencio como ciudad piloto.',
        stores: 'Se publicará en las tiendas de apps cuando tenga usuarios recurrentes: Play Store pide una prueba cerrada con 12 testers durante 14 días.',
      },
      next: {
        eyebrow: 'Siguiente proyecto', h2a: 'Las buenas ideas no terminan', h2b: 'aquí.', label: 'Siguiente caso', slug: 'duartes-auto-detailing', open: 'Explorar proyecto',
        yoursEyebrow: 'Tu proyecto puede ser el siguiente', yoursA: 'El siguiente puede ser', yoursB: 'el tuyo.',
      },
    },
    en: {
      tagline: 'The pitch gets organized too.', kicker: 'Our sports facility booking platform.',
      heroFacts: [['Type', 'Own product'], ['Area', 'Sports platform'], ['Status', 'In operation']],
      explore: 'Explore the case', visit: 'Visit ConectaPlay',
      start: {
        eyebrow: 'The starting point', h2a: 'The game starts before you step onto', h2b: 'the pitch.',
        body: 'Many sports complexes run bookings, payments and availability by hand, over WhatsApp or in a notebook: dozens of messages to set up a game, cash payments, double bookings and empty pitches.',
        sides: [
          { label: 'Players', title: 'Wanting to play doesn’t always mean finding where.', desc: 'Discover games, see the open spots and decide how to join.' },
          { label: 'Owners', title: 'Having a pitch also means organizing its availability.', desc: 'Present spaces, schedules, conditions and prices clearly.' },
        ],
        closeA: 'The opportunity wasn’t in solving each need separately.', closeB: 'It was in connecting them.',
      },
      product: {
        eyebrow: 'Product decision', h2a: 'Two needs.', h2b: 'One experience.',
        body: 'ConectaPlay connects football (5v5, 7v7) and volleyball players with nearby pitches. Players find games, join and pay from their phone; owners list their pitch, prices and availability.',
        cards: [
          { label: 'Players', desc: 'Find games on a map or list, filter by sport, time and format, pay in the app and get instant confirmation.' },
          { label: 'Owners', desc: 'List the pitch with photos, prices and availability; players sign up and pay on their own. A dashboard with games, revenue, occupancy and a digital schedule.' },
        ],
        points: [
          { title: 'Tailored journeys', desc: 'Each type of user gets the tools for what they need to do.' },
          { title: 'Connected information', desc: 'Pitches, games and players are part of the same model.' },
          { title: 'Clear processes', desc: 'Discovering, joining, paying and managing follow simple steps.' },
        ],
        model: 'A published model with no monthly fee: a commission per paid game.',
      },
      live: {
        eyebrow: 'The work in action', h2a: 'This is', h2b: 'ConectaPlay.',
        body: 'Real screens from app.conectaplay.co. Players: from the first touch to a match detail.',
        tab: 'Players',
        screens: ['Find your next match', 'Match detail: pitch, price, date and spots', 'Location, organizer and cancellation policy'],
        caption: 'Real app screenshots (player account).',
        tabsLabel: 'App views', ownerTab: 'Owners',
        ownerBody: 'Real screens from the owner panel: places, their spaces, each space’s rate and the game history.',
        ownerScreens: ['My places: the venue and its spaces', 'My spaces: sport, amenities and hourly price', 'My space: rate, estimate per player and “Create game”', 'Game history'],
        ownerCaption: 'Real app screenshots (test owner account).',
      },
      tech: {
        eyebrow: 'Technology', h2a: 'The technology that makes it', h2b: 'possible.',
        body: 'A stack chosen to connect the user experience, the business logic and payments.',
        items: [
          { name: 'Ionic + Angular', role: 'Frontend', desc: 'Offered today as a web app at app.conectaplay.co: it runs in the phone’s browser, nothing to download.' },
          { name: 'NestJS', role: 'Backend', desc: 'The platform’s backend.' },
          { name: 'PostgreSQL', role: 'Data', desc: 'The platform’s database.' },
          { name: 'Wompi', role: 'Payments', desc: 'Payments integrated in the app.' },
          { name: 'Astro', role: 'Landing', desc: 'Landing page at conectaplay.co, fast and indexable.' },
        ],
        infraLabel: 'Infrastructure', infra: ['Hetzner', 'Coolify'],
        result: 'It is in operation today at app.conectaplay.co, with Villavicencio as the pilot city.',
        stores: 'It will be published on the app stores once it has recurring users: Play Store requires a closed test with 12 testers for 14 days.',
      },
      next: {
        eyebrow: 'Next project', h2a: 'Good ideas don’t end', h2b: 'here.', label: 'Next case', slug: 'duartes-auto-detailing', open: 'Explore project',
        yoursEyebrow: 'Your project could be next', yoursA: 'The next one could be', yoursB: 'yours.',
      },
    },
  },
};

/**
 * Óptica Alemania (brief §3.5, mockups #34/#35 hero, #39/#64 desafío, #91/#99 solución, #40/#61 trabajo en acción,
 * #10/#51 entrega). Decisions by Oscar (28 nov 2026): label «Cliente»; name Sanity as the admin the client uses to
 * change the site's photos and videos; «Sin un sitio web propio» is NOT published. Facts from src/data/cases.ts.
 * Screens: real captures of opticaalemania.co taken with Playwright on 28 nov 2026 (unedited). No metrics.
 */
export interface OpticaNarrative {
  tagline: string; chips: string[]; explore: string; visit: string;
  challenge: { eyebrow: string; h2a: string; h2b: string; items: { title: string; desc: string }[] };
  solution: { eyebrow: string; h2a: string; h2b: string; body: string; points: { title: string; desc: string }[] };
  work: { eyebrow: string; h2a: string; h2b: string; body: string; tabsLabel: string; prev: string; next: string; pages: { key: string; label: string; desc: string; alt: string }[]; caption: string };
  delivery: { eyebrow: string; h2a: string; h2b: string; pill: string; cols: { title: string; desc: string }[]; stackLabel: string; stack: string[] };
  next: { eyebrow: string; h2a: string; h2b: string; label: string; slug: string; open: string; yoursEyebrow: string; yoursA: string; yoursB: string };
}

export const opticaNarrative: Record<Locale, OpticaNarrative> = {
  es: {
    tagline: 'La atención también empieza antes de llegar.',
    chips: ['Sitio web institucional', 'Responsive', 'Proyecto entregado'],
    explore: 'Explorar el caso', visit: 'Visitar el sitio',
    challenge: {
      eyebrow: 'El desafío', h2a: 'La confianza ya existía.', h2b: 'Faltaba un lugar para contarla.',
      items: [
        { title: 'Una sede en Barzal', desc: 'Atención optométrica, evaluaciones especializadas y venta de monturas en Barzal, Villavicencio.' },
        { title: 'Servicios poco conocidos', desc: 'La mayoría de la gente no conoce por su nombre los servicios clínicos de una óptica: había que explicarlos con lenguaje claro y responsable.' },
        { title: 'Consultas con contexto', desc: 'Cada consulta debía llegar a WhatsApp sabiendo qué la motivó.' },
      ],
    },
    solution: {
      eyebrow: 'La solución', h2a: 'Un sitio claro, cercano y', h2b: 'fácil de mantener.',
      body: 'Inicio con una propuesta directa —«Cuidamos tu visión con experiencia y tecnología»— y botón para consultar por WhatsApp.',
      points: [
        { title: 'Información bien organizada', desc: 'Servicios explicados uno a uno, procedimientos con la tecnología en acción, atención visual infantil, monturas y la sede con «Cómo llegar» y horarios.' },
        { title: 'Experiencia adaptable', desc: 'Páginas estáticas en Astro que cargan rápido en el celular y se adaptan a cualquier pantalla.' },
        { title: 'Multimedia administrable', desc: 'El equipo de Óptica Alemania cambia las fotos y los videos de la web desde Sanity, su administrador de contenido.' },
      ],
    },
    work: {
      eyebrow: 'El trabajo en acción', h2a: 'Cinco páginas,', h2b: 'una misma experiencia.',
      body: 'Recorre el sitio tal como está publicado en opticaalemania.co.', tabsLabel: 'Páginas del sitio', prev: 'Página anterior', next: 'Página siguiente',
      pages: [
        { key: 'inicio', label: 'Inicio', desc: 'Propuesta directa y consulta por WhatsApp desde el primer pantallazo.', alt: 'Inicio de opticaalemania.co: «Óptica Alemania: tu óptica en el Barzal, Villavicencio»' },
        { key: 'nosotros', label: 'Nosotros', desc: 'Su historia y el compromiso con el cuidado de la salud visual.', alt: 'Página Nosotros de opticaalemania.co: «personas detrás de cada mirada»' },
        { key: 'servicios', label: 'Servicios', desc: 'Optometría especializada, lentes de contacto, presión intraocular, ojo seco y urgencias oculares.', alt: 'Página Servicios de opticaalemania.co: «Servicios de optometría y óptica en Villavicencio»' },
        { key: 'procedimientos', label: 'Procedimientos', desc: 'Procedimientos visuales en video, con la tecnología en acción.', alt: 'Página Procedimientos de opticaalemania.co: «Procedimientos visuales en video: así evaluamos tu visión»' },
        { key: 'contacto', label: 'Contacto', desc: 'Cómo llegar, horarios y contacto directo por WhatsApp o llamada.', alt: 'Página Contacto de opticaalemania.co: «Contacto y cómo llegar a Óptica Alemania en Villavicencio»' },
      ],
      caption: 'Capturas reales de opticaalemania.co (28 nov 2026).',
    },
    delivery: {
      eyebrow: 'La entrega', h2a: 'Lo que quedó', h2b: 'en línea.', pill: 'Proyecto entregado',
      cols: [
        { title: 'Sitio de cinco páginas', desc: 'Inicio, nosotros, servicios, procedimientos y contacto, cada una con title y descripción propios, sitemap activo y robots abierto.' },
        { title: 'Contenido audiovisual administrable', desc: 'Fotos y videos que el equipo actualiza desde Sanity; los textos viven en el código.' },
        { title: 'Información y contacto accesibles', desc: 'Sede con galería, «Cómo llegar», horarios, beneficios del Club Descuentos Cofrem y unas 14 variantes de WhatsApp según la intención de cada consulta.' },
      ],
      stackLabel: 'Tecnología', stack: ['Astro', 'Sanity'],
    },
    next: {
      eyebrow: 'Siguiente proyecto', h2a: 'Las buenas ideas no terminan', h2b: 'aquí.', label: 'Siguiente caso', slug: 'abogados-lobo', open: 'Explorar proyecto',
      yoursEyebrow: 'Tu proyecto puede ser el siguiente', yoursA: 'El siguiente puede ser', yoursB: 'el tuyo.',
    },
  },
  en: {
    tagline: 'Care also starts before you arrive.',
    chips: ['Business website', 'Responsive', 'Delivered project'],
    explore: 'Explore the case', visit: 'Visit the site',
    challenge: {
      eyebrow: 'The challenge', h2a: 'The trust was already there.', h2b: 'It needed a place to be told.',
      items: [
        { title: 'A location in Barzal', desc: 'Eye exams, specialized evaluations and frames in Barzal, Villavicencio.' },
        { title: 'Little-known services', desc: 'Most people don’t know clinical eye services by name: they had to be explained clearly and responsibly.' },
        { title: 'Inquiries with context', desc: 'Every inquiry had to reach WhatsApp knowing what triggered it.' },
      ],
    },
    solution: {
      eyebrow: 'The solution', h2a: 'A clear, approachable site that’s', h2b: 'easy to maintain.',
      body: 'A direct homepage promise — “We care for your vision with experience and technology” — with a WhatsApp button.',
      points: [
        { title: 'Well-organized information', desc: 'Services explained one by one, procedures showing the technology in action, children’s eye care, frames and the location with directions and opening hours.' },
        { title: 'Adaptive experience', desc: 'Static Astro pages that load fast on mobile and adapt to any screen.' },
        { title: 'Manageable media', desc: 'The Óptica Alemania team changes the site’s photos and videos from Sanity, their content admin.' },
      ],
    },
    work: {
      eyebrow: 'The work in action', h2a: 'Five pages,', h2b: 'one experience.',
      body: 'Browse the site as it is published at opticaalemania.co.', tabsLabel: 'Site pages', prev: 'Previous page', next: 'Next page',
      pages: [
        { key: 'inicio', label: 'Home', desc: 'A direct promise and a WhatsApp inquiry from the first screen.', alt: 'opticaalemania.co homepage: “Óptica Alemania: your optician in Barzal, Villavicencio” (in Spanish)' },
        { key: 'nosotros', label: 'About', desc: 'Their story and their commitment to eye care.', alt: 'opticaalemania.co About page (in Spanish)' },
        { key: 'servicios', label: 'Services', desc: 'Specialized optometry, contact lenses, eye pressure, dry eye and eye emergencies.', alt: 'opticaalemania.co Services page (in Spanish)' },
        { key: 'procedimientos', label: 'Procedures', desc: 'Eye procedures on video, with the technology in action.', alt: 'opticaalemania.co Procedures page (in Spanish)' },
        { key: 'contacto', label: 'Contact', desc: 'Directions, opening hours and direct contact by WhatsApp or phone.', alt: 'opticaalemania.co Contact page (in Spanish)' },
      ],
      caption: 'Real screenshots of opticaalemania.co (28 Nov 2026).',
    },
    delivery: {
      eyebrow: 'The delivery', h2a: 'What went', h2b: 'live.', pill: 'Delivered project',
      cols: [
        { title: 'A five-page site', desc: 'Home, about, services, procedures and contact, each with its own title and description, an active sitemap and open robots.txt.' },
        { title: 'Manageable audiovisual content', desc: 'Photos and videos the team updates from Sanity; the copy lives in the code.' },
        { title: 'Accessible information and contact', desc: 'Location with gallery, directions, opening hours, the Cofrem discount club and about 14 pre-filled WhatsApp messages by intent.' },
      ],
      stackLabel: 'Technology', stack: ['Astro', 'Sanity'],
    },
    next: {
      eyebrow: 'Next project', h2a: 'Good ideas don’t end', h2b: 'here.', label: 'Next case', slug: 'abogados-lobo', open: 'Explore project',
      yoursEyebrow: 'Your project could be next', yoursA: 'The next one could be', yoursB: 'yours.',
    },
  },
};
