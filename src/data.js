// All site content lives here so it can be edited in one place.

// Background music: paste a YouTube link (watch?v=..., youtu.be/..., shorts/...).
// Leave empty to hide the music button.
export const MUSIC_URL = 'https://youtu.be/5sV1a6Aiuag';

export const CONTACT = {
  whatsapp: 'https://wa.me/16786290119',
  gmail: 'https://mail.google.com/mail/?view=cm&fs=1&to=saework11@gmail.com',
  phoneLabel: '+1 678 629 0119',
  email: 'saework11@gmail.com',
};

export const NAME = 'Sebastian Farias';
export const FULL_NAME = 'Sebastian Eduardo Farias Villamizar';
const CF_SITE = 'https://cfcleanshine.pages.dev/';
const SECTION_IDS = ['about', 'skills', 'projects', 'experience', 'contact'];

const navLinks = (labels) => SECTION_IDS.map((id, i) => ({ href: `#${id}`, label: labels[i] }));

export const CONTENT = {
  en: {
    nav: {
      links: navLinks(['About', 'Skills', 'Projects', 'Experience', 'Contact']),
      toLight: 'Switch to light mode',
      toDark: 'Switch to dark mode',
      menu: 'Toggle menu',
      lang: 'Cambiar a español',
      musicPlay: 'Play background music',
      musicPause: 'Pause background music',
      musicError: "Couldn't load the music right now — try again later.",
    },
    hero: {
      greeting: "Hey, how's it going? I'm",
      role: 'I build websites, design interfaces & make games',
      intro:
        "I make clean, responsive websites, script games in Lua, and model 3D stuff in Blender. Fair warning: I'm a bit of a perfectionist — I'll happily spend an extra hour getting the little details just right.",
      ctaWork: "See what I've made",
      ctaTalk: 'Say hi',
    },
    about: {
      eyebrow: 'About me',
      title: 'A little about me',
      paragraphs: [
        "I'm Sebastian, a bilingual (English & Spanish) developer from Marietta, Georgia. I love taking an idea and turning it into something real that actually works — from building my family's cleaning business website from scratch to the game I'm making in Roblox Studio.",
        "Before diving into code, I worked hotel front desks and call centers, so talking with people and staying organized under pressure comes naturally. I keep things friendly and easygoing, but I take the work seriously.",
      ],
      stats: [
        { value: '3', label: 'Languages I speak' },
        { value: '2018', label: 'Building PCs since' },
        { value: '2', label: "Projects I'm proud of" },
      ],
    },
    skills: {
      eyebrow: 'Skills',
      title: "Stuff I'm good at",
      hint: 'Hover over a skill to see more (or just tap it on your phone).',
      groups: [
        {
          title: 'Tech',
          skills: [
            { name: 'Web Development', detail: 'Responsive websites built from scratch that look great on any screen.' },
            { name: 'HTML / CSS', detail: 'Clean markup, modern layouts, and smooth animations like the ones on this page.' },
            { name: 'JavaScript', detail: 'Making pages interactive — and tracking down bugs until they give up.' },
            { name: 'React', detail: 'Component-based sites that are fast and easy to grow. This one included!' },
            { name: 'Lua', detail: 'Gameplay systems and scripting for my game in Roblox Studio.' },
            { name: 'Java', detail: 'Object-oriented programming and the logic behind the scenes.' },
            { name: 'UI Design', detail: "A perfectionist's eye for detail plus a creative streak — interfaces that just feel right." },
            { name: '3D Modeling · Blender', detail: 'Models and assets for games and visual projects.' },
            { name: 'Artificial Intelligence', detail: 'Advanced knowledge of AI tools and workflows to build faster and smarter.' },
          ],
        },
        {
          title: 'Everything else',
          skills: [
            { name: 'Excel Spreadsheets', detail: 'PivotTables, charts, and turning messy data into something clear.' },
            { name: 'Microsoft Word', detail: 'Neat, professional documents and formatting.' },
            { name: 'Analytical Thinking', detail: 'Breaking big problems into small ones and finding the simplest fix.' },
            { name: 'Bilingual', detail: 'Native Spanish, fluent English — and some Portuguese too.' },
            { name: 'Professional & Serious', detail: 'Easygoing to work with, but always reliable and committed to quality.' },
          ],
        },
      ],
    },
    projects: {
      eyebrow: 'Projects',
      title: "Things I've been working on",
      visit: 'Visit the site',
      items: [
        {
          title: 'My Roblox Game',
          status: 'Still in the works',
          description:
            "My own original game, built in Roblox Studio. I write the gameplay in Lua, build the 3D models in Blender, and use Java for some of the behind-the-scenes logic. It's a passion project that gets better every week.",
          highlights: ['Gameplay systems scripted in Lua', 'Custom 3D models made in Blender', 'Lots of testing (and fixing)'],
          tags: ['Roblox Studio', 'Lua', 'Blender', 'Java'],
        },
        {
          title: 'CF Clean and Shine',
          status: 'Live',
          url: CF_SITE,
          description:
            "My family's residential cleaning business. I built the website from the ground up and take care of everything online — accounts, the Google listing, and social media.",
          highlights: [
            'Designed and built the website from scratch',
            'Keep the Google Business Profile up to date — hours, services, contact info',
            'Create social media posts to bring in new clients',
          ],
          tags: ['Web Development', 'HTML / CSS', 'JavaScript', 'Digital Marketing'],
        },
      ],
    },
    experience: {
      eyebrow: 'Experience',
      title: "Where I've been",
      items: [
        { role: 'Front Desk Receptionist', place: 'Hotel', time: '6 months', detail: 'Check-ins, reservations, scheduling, and helping guests in English and Spanish.' },
        { role: 'Call Center Representative', place: 'Customer Service', time: '6 months', detail: 'Lots of calls, lots of happy customers — bilingual phone support and careful record-keeping.' },
        { role: 'Building & Fixing PCs', place: 'Personal', time: '2018 – Present', detail: 'Custom AMD AM4/AM5 builds, upgrades, BIOS tweaks, and troubleshooting.' },
        { role: 'Server', place: 'Customer Service', time: '', detail: 'Friendly service and teamwork in a busy, fast-paced place.' },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'How are things on your end?',
      text: "Got a project, a job, or just want to chat? Send me a message on WhatsApp or drop me an email — I usually reply pretty quickly, in English or Spanish.",
    },
    footer: { thanks: 'Thanks for stopping by!', top: 'Back to top' },
  },

  es: {
    nav: {
      links: navLinks(['Sobre mí', 'Habilidades', 'Proyectos', 'Experiencia', 'Contacto']),
      toLight: 'Cambiar a modo claro',
      toDark: 'Cambiar a modo oscuro',
      menu: 'Abrir o cerrar el menú',
      lang: 'Switch to English',
      musicPlay: 'Reproducir música de fondo',
      musicPause: 'Pausar música de fondo',
      musicError: 'No se pudo cargar la música ahora mismo — inténtalo más tarde.',
    },
    hero: {
      greeting: '¡Hola! ¿Qué tal? Soy',
      role: 'Creo sitios web, diseño interfaces y hago videojuegos',
      intro:
        'Hago sitios web limpios y adaptables, programo juegos en Lua y modelo en 3D con Blender. Te aviso: soy un poco perfeccionista — no me molesta pasar una hora extra puliendo los pequeños detalles.',
      ctaWork: 'Mira lo que he hecho',
      ctaTalk: 'Salúdame',
    },
    about: {
      eyebrow: 'Sobre mí',
      title: 'Un poco sobre mí',
      paragraphs: [
        'Soy Sebastian, desarrollador bilingüe (inglés y español) de Marietta, Georgia. Me encanta tomar una idea y convertirla en algo real que funcione — desde el sitio web del negocio de limpieza de mi familia, hecho desde cero, hasta el juego que estoy creando en Roblox Studio.',
        'Antes de meterme de lleno en la programación trabajé en recepción de hotel y en call centers, así que hablar con la gente y mantenerme organizado bajo presión me sale natural. Soy relajado y amigable, pero me tomo el trabajo en serio.',
      ],
      stats: [
        { value: '3', label: 'Idiomas que hablo' },
        { value: '2018', label: 'Armando PCs desde' },
        { value: '2', label: 'Proyectos de los que estoy orgulloso' },
      ],
    },
    skills: {
      eyebrow: 'Habilidades',
      title: 'Lo que se me da bien',
      hint: 'Pasa el cursor sobre una habilidad para ver más (o tócala en tu celular).',
      groups: [
        {
          title: 'Tecnología',
          skills: [
            { name: 'Desarrollo web', detail: 'Sitios web adaptables, hechos desde cero, que se ven bien en cualquier pantalla.' },
            { name: 'HTML / CSS', detail: 'Código limpio, diseños modernos y animaciones suaves como las de esta página.' },
            { name: 'JavaScript', detail: 'Hacer páginas interactivas — y perseguir errores hasta que se rindan.' },
            { name: 'React', detail: 'Sitios basados en componentes, rápidos y fáciles de ampliar. ¡Como este!' },
            { name: 'Lua', detail: 'Sistemas de juego y scripts para mi juego en Roblox Studio.' },
            { name: 'Java', detail: 'Programación orientada a objetos y la lógica detrás de escena.' },
            { name: 'Diseño UI', detail: 'Ojo perfeccionista para los detalles y mucha creatividad — interfaces que se sienten bien.' },
            { name: 'Modelado 3D · Blender', detail: 'Modelos y recursos para juegos y proyectos visuales.' },
            { name: 'Inteligencia artificial', detail: 'Conocimiento avanzado de herramientas y flujos de IA para trabajar más rápido y mejor.' },
          ],
        },
        {
          title: 'Todo lo demás',
          skills: [
            { name: 'Hojas de cálculo en Excel', detail: 'Tablas dinámicas, gráficos y convertir datos desordenados en algo claro.' },
            { name: 'Microsoft Word', detail: 'Documentos ordenados, profesionales y bien formateados.' },
            { name: 'Pensamiento analítico', detail: 'Dividir los problemas grandes en pequeños y encontrar la solución más simple.' },
            { name: 'Bilingüe', detail: 'Español nativo, inglés fluido — y algo de portugués.' },
            { name: 'Profesional y serio', detail: 'Fácil de trabajar conmigo, pero siempre confiable y comprometido con la calidad.' },
          ],
        },
      ],
    },
    projects: {
      eyebrow: 'Proyectos',
      title: 'En lo que he estado trabajando',
      visit: 'Visitar el sitio',
      items: [
        {
          title: 'Mi juego de Roblox',
          status: 'Todavía en desarrollo',
          description:
            'Mi propio juego original, hecho en Roblox Studio. Programo la jugabilidad en Lua, creo los modelos 3D en Blender y uso Java para parte de la lógica detrás de escena. Es un proyecto personal que mejora cada semana.',
          highlights: ['Sistemas de juego programados en Lua', 'Modelos 3D propios hechos en Blender', 'Muchas pruebas (y muchos arreglos)'],
          tags: ['Roblox Studio', 'Lua', 'Blender', 'Java'],
        },
        {
          title: 'CF Clean and Shine',
          status: 'En línea',
          url: CF_SITE,
          description:
            'El negocio familiar de limpieza residencial. Construí el sitio web desde cero y me encargo de todo lo digital — las cuentas, el perfil de Google y las redes sociales.',
          highlights: [
            'Diseñé y construí el sitio web desde cero',
            'Mantengo al día el Perfil de Empresa en Google — horarios, servicios y contacto',
            'Creo publicaciones en redes sociales para atraer nuevos clientes',
          ],
          tags: ['Desarrollo web', 'HTML / CSS', 'JavaScript', 'Marketing digital'],
        },
      ],
    },
    experience: {
      eyebrow: 'Experiencia',
      title: 'Por dónde he pasado',
      items: [
        { role: 'Recepcionista', place: 'Hotel', time: '6 meses', detail: 'Check-in, reservas, agendas y atención a huéspedes en inglés y español.' },
        { role: 'Representante de call center', place: 'Servicio al cliente', time: '6 meses', detail: 'Muchas llamadas y muchos clientes contentos — soporte bilingüe y registros cuidadosos.' },
        { role: 'Armado y reparación de PCs', place: 'Personal', time: '2018 – Presente', detail: 'Equipos AMD AM4/AM5 a medida, mejoras, ajustes de BIOS y solución de problemas.' },
        { role: 'Mesero', place: 'Servicio al cliente', time: '', detail: 'Atención amable y trabajo en equipo en un lugar con mucho movimiento.' },
      ],
    },
    contact: {
      eyebrow: 'Contacto',
      title: '¿Y tú, cómo vas?',
      text: '¿Tienes un proyecto, un trabajo o simplemente quieres charlar? Escríbeme por WhatsApp o mándame un correo — normalmente respondo rápido, en español o en inglés.',
    },
    footer: { thanks: '¡Gracias por pasar!', top: 'Volver arriba' },
  },
};
