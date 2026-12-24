// All site content lives here so it can be edited in one place.
import cfScreenshot from './assets/cf-clean-and-shine.webp';
import ondaScreenshot from './assets/onda-music.webp';

// Background music: paste a YouTube link (watch?v=..., youtu.be/..., shorts/...).
// Leave empty to hide the music button.
export const MUSIC_URL = 'https://youtu.be/5sV1a6Aiuag';

// Resume: put the PDF in public/ and write its name here, e.g. './resume.pdf'.
// Leave empty to hide the resume link.
export const RESUME_URL = './Sebastian-Farias-Resume.pdf';

// Cloudflare Turnstile site key (public by design; the secret key lives only in Cloudflare).
// `npm run dev` uses Cloudflare's always-passes test key.
export const TURNSTILE_SITE_KEY =
  import.meta.env.VITE_TURNSTILE_SITE_KEY || (import.meta.env.DEV ? '1x00000000000000000000AA' : '0x4AAAAAAG_cxUxV1qX4-NZb');

export const CONTACT = {
  whatsapp: 'https://wa.me/16786290119',
  gmail: 'https://mail.google.com/mail/?view=cm&fs=1&to=saework11@gmail.com',
  phoneLabel: '+1 678 629 0119',
  email: 'saework11@gmail.com',
  github: 'https://github.com/SaeWertiqal',
};

export const NAME = 'Sebastián Farias';
const ONDA_RELEASES = 'https://github.com/SaeWertiqal/onda-downloads/releases';
const CF_SITE = 'https://cfcleanshine.pages.dev/';
const SECTION_IDS = ['services', 'projects', 'about', 'skills', 'experience', 'contact'];

const navLinks = (labels) => SECTION_IDS.map((id, i) => ({ href: `#${id}`, label: labels[i] }));

export const CONTENT = {
  en: {
    meta: {
      title: 'Sebastián Farias | Websites for small businesses in Georgia',
      description: 'Independent bilingual web developer in Georgia, USA. Custom, mobile-friendly websites for small businesses, with prices listed up front.',
    },
    nav: {
      links: navLinks(['Services', 'Projects', 'About', 'Skills', 'Experience', 'Contact']),
      toLight: 'Switch to light mode',
      toDark: 'Switch to dark mode',
      menu: 'Toggle menu',
      lang: 'Cambiar a español',
      motionPause: 'Pause background motion',
      motionPlay: 'Resume background motion',
      musicPlay: 'Play background music',
      musicPause: 'Pause background music',
      musicError: "Couldn't load the music right now. Try again later.",
    },
    hero: {
      role: 'Independent web developer in Georgia, USA',
      headline: 'Modern websites for growing businesses.',
      intro:
        'I design and build custom sites for small businesses, in English and Spanish, with prices listed up front. I also built Onda, a free music player for Windows.',
      ctaQuote: 'Get a Free Quote',
      ctaWork: 'View My Work',
      hiring: 'Hiring? I am looking for an internship or part-time role in web development or IT support.',
      experience: 'Education and experience',
      skills: 'Skills',
      resume: 'Resume',
      scroll: 'Go to services and pricing',
    },
    services: {
      title: 'Services & Pricing',
      intro: 'Introductory prices for small businesses. Every site is designed for your business, works well on phones, and you talk directly with me from start to finish.',
      items: [
        {
          id: 'essential',
          name: 'Essential Website',
          price: '$199',
          summary: 'What customers need to find you and contact you, on one page.',
          features: [
            'Custom single-page website',
            'Mobile-responsive design',
            'Business information and services',
            'Contact and social media links',
            'Basic on-page SEO',
            'One revision round',
          ],
          cta: 'Choose Essential',
        },
        {
          id: 'professional',
          name: 'Professional Website',
          price: '$349',
          summary: 'More room to show your work and explain what you do.',
          features: [
            'Everything included in Essential',
            'Up to five pages',
            'Contact form',
            'Project or service gallery',
            'Google Maps integration',
            'Two revision rounds',
          ],
          cta: 'Choose Professional',
        },
        {
          id: 'care',
          name: 'Website Care',
          price: '$25',
          period: '/month',
          summary: 'Help after launch, only if you want it.',
          features: [
            'Optional maintenance',
            'Up to 30 minutes of monthly content updates',
            'Website functionality checks',
            'Basic technical support',
          ],
          cta: 'Choose Website Care',
        },
      ],
      notes: [
        { term: 'Payment', detail: 'Half before I start and half when you approve the website, before it goes live. No subscription is required, and Website Care is optional.' },
        { term: 'Delivery', detail: 'I confirm the delivery date in writing with your quote, before you pay anything.' },
        { term: 'Hosting and domain', detail: 'You choose and pay for your hosting and domain, and I publish the website there.' },
        { term: 'The website is yours', detail: 'After the final payment you receive the code and files. The hosting and domain accounts are in your name.' },
        { term: 'Quoted separately', detail: 'Paid third-party services, advanced functionality and additional revisions. You see the cost before you agree to it.' },
        { term: 'Need something else?', detail: 'Describe it in the quote form and I will price it as a custom project.', link: 'Request a custom project' },
      ],
    },
    quote: {
      title: 'Get a free quote',
      text: 'Tell me about your business and what you need. I will reply personally, in English or Spanish, with a price and any questions.',
      labels: {
        name: 'Full name',
        business: 'Business name',
        email: 'Email',
        phone: 'Phone number',
        website: 'Existing website',
        service: 'Service of interest',
        description: 'Project description',
      },
      optional: '(optional)',
      choose: 'Choose a service',
      services: {
        essential: 'Essential Website',
        professional: 'Professional Website',
        care: 'Website Care',
        custom: 'Custom Project',
      },
      descriptionHint: 'What does your business do, and what should the website help with?',
      required: {
        name: 'Enter your full name.',
        business: 'Enter your business name.',
        email: 'Enter your email so I can reply.',
        service: 'Choose a service.',
        description: 'Describe your project in a sentence or two.',
      },
      invalid: {
        email: 'Enter a complete email, like name@example.com.',
        phone: 'Enter a phone number with 7 to 15 digits, or leave it empty.',
        website: 'Enter a web address like mybusiness.com, or leave it empty.',
        service: 'Choose a service.',
      },
      subject: 'Quote request',
      how: 'Prefer WhatsApp? It opens with your message already written, and you press send there.',
      send: 'Send request',
      sending: 'Sending…',
      sendWhatsapp: 'Continue in WhatsApp',
      status: {
        sent: 'Your request was sent. I will reply to the email you gave me.',
        unchecked: 'Your request was not sent. The spam check has not finished. If you see a box above the buttons, tick it. Then send again, use WhatsApp or write to',
        failed: 'Your request was not sent. Your answers are still here. Try again, use WhatsApp or write to',
        whatsapp: 'Your request is not sent yet. Press send in WhatsApp. If it did not open, use the other button or write to',
      },
    },
    about: {
      title: 'A little about me',
      paragraphs: [
        "I'm Sebastián, a bilingual (English & Spanish) developer from Marietta, Georgia. I love taking an idea and turning it into something real that actually works, from building my family's cleaning business website from scratch to Onda, a music player for Windows, and the game I'm making in Roblox Studio.",
        "In January 2027 I start an Associate of Applied Science in Computer Programming at Chattahoochee Technical College.",
        "Before diving into code, I worked hotel front desks and call centers, so talking with people and staying organized under pressure comes naturally. I keep things friendly and easygoing, but I take the work seriously.",
      ],
      stats: [
        { value: '3', label: 'Languages I speak' },
        { value: '2018', label: 'Building PCs since' },
      ],
    },
    skills: {
      title: 'Skills and tools',
      hint: 'Hover over a skill or select it to see more.',
      groups: [
        {
          title: 'Tech',
          skills: [
            { name: 'Web Development', detail: 'Responsive websites built from scratch that look great on any screen.' },
            { name: 'HTML / CSS', detail: 'Clean markup, modern layouts, and smooth animations like the ones on this page.' },
            { name: 'JavaScript', detail: 'Making pages interactive, and tracking down bugs until they give up.' },
            { name: 'React', detail: 'Used for this website and, with TypeScript, for the Onda music player.' },
            { name: 'Lua', detail: 'Gameplay systems and scripting for my game in Roblox Studio.' },
            { name: 'Java', detail: 'Object-oriented programming and the logic behind the scenes.' },
            { name: 'UI Design', detail: "A perfectionist's eye for detail plus a creative streak, for interfaces that just feel right." },
            { name: '3D Modeling · Blender', detail: 'Models and assets for games and visual projects.' },
            { name: 'AI coding tools', detail: 'I used them to build Onda, then tested the betas, documented bugs and decided what to fix.' },
          ],
        },
        {
          title: 'Everything else',
          skills: [
            { name: 'PC hardware and Windows support', detail: 'Building and upgrading desktops, installing Windows and drivers, BIOS settings and troubleshooting.' },
            { name: 'Excel Spreadsheets', detail: 'PivotTables, charts, and turning messy data into something clear.' },
            { name: 'Analytical Thinking', detail: 'Breaking big problems into small ones and finding the simplest fix.' },
            { name: 'Bilingual', detail: 'Native Spanish, fluent English, and some Portuguese too.' },
          ],
        },
      ],
    },
    projects: {
      title: 'Projects',
      visit: 'Visit the site',
      releases: 'Releases on GitHub',
      groups: { commercial: 'Business websites', personal: 'Personal projects' },
      items: [
        {
          type: 'personal',
          title: 'Onda Music',
          image: { src: ondaScreenshot, width: 1280, height: 700, alt: 'Onda Music playing a song, with its visualizer, playlists and library' },
          status: 'Free beta',
          url: 'https://onda-music-9r6.pages.dev/en/',
          releases: ONDA_RELEASES,
          description:
            'A free music player for Windows that works offline, with no account. I built it with AI coding tools, tested each beta and used tester feedback to decide what to fix.',
          highlights: [
            'Playlists, six visualizers, separate speed and pitch controls',
            'Fixed duplicate imports and libraries that went missing after a restart',
            'Public beta releases on GitHub and a bilingual website',
          ],
          tags: ['React', 'TypeScript', 'Tauri', 'AI coding tools'],
        },
        {
          type: 'personal',
          title: 'My Roblox Game',
          status: 'Still in the works',
          description:
            "My own original game, built in Roblox Studio. I write the gameplay in Lua, build the 3D models in Blender, and use Java for some of the behind-the-scenes logic. It's a passion project that gets better every week.",
          highlights: ['Gameplay systems scripted in Lua', 'Custom 3D models made in Blender', 'Lots of testing (and fixing)'],
          tags: ['Roblox Studio', 'Lua', 'Blender', 'Java'],
        },
        {
          // Business projects need a screenshot (src/assets) and a url to the live site.
          type: 'commercial',
          title: 'CF Clean and Shine',
          image: { src: cfScreenshot, width: 1280, height: 665, alt: 'Home page of the CF Clean and Shine website' },
          status: 'Live',
          url: CF_SITE,
          description:
            "My family's residential cleaning business. I built the website from the ground up and take care of everything online: accounts, the Google listing, and social media.",
          highlights: [
            'Designed and built the website from scratch',
            'Keep the Google Business Profile up to date: hours, services, contact info',
            'Create social media posts to bring in new clients',
          ],
          tags: ['Web Development', 'HTML / CSS', 'JavaScript', 'Digital Marketing'],
        },
      ],
    },
    experience: {
      title: 'Education and experience',
      items: [
        { role: 'Associate of Applied Science in Computer Programming', place: 'Chattahoochee Technical College', time: 'Starts January 2027, graduation expected 2029', detail: 'Incoming student.' },
        { role: 'Building & Fixing PCs', place: 'Personal', time: '2018 – Present', detail: 'Custom AMD AM4/AM5 builds, upgrades, BIOS tweaks, and troubleshooting.' },
        { role: 'Front Desk Receptionist', place: 'Hotel', time: '6 months', detail: 'Check-ins, reservations, scheduling, and helping guests in English and Spanish.' },
        { role: 'Call Center Representative', place: 'Customer Service', time: '6 months', detail: 'Lots of calls, lots of happy customers: bilingual phone support and careful record-keeping.' },
        { role: 'Server', place: 'Customer Service', time: '', detail: 'Friendly service and teamwork in a busy, fast-paced place.' },
      ],
    },
    contact: {
      title: 'Hiring, or just want to talk?',
      text: "Send me a message on WhatsApp or drop me an email. I usually reply pretty quickly, in English or Spanish.",
    },
    footer: { thanks: 'Thanks for stopping by!', top: 'Back to top' },
  },

  es: {
    meta: {
      title: 'Sebastián Farias | Sitios web para pequeños negocios en Georgia',
      description: 'Desarrollador web bilingüe e independiente en Georgia, EE. UU. Sitios web a medida para pequeños negocios, adaptados al celular y con precios a la vista.',
    },
    nav: {
      links: navLinks(['Servicios', 'Proyectos', 'Sobre mí', 'Habilidades', 'Experiencia', 'Contacto']),
      toLight: 'Cambiar a modo claro',
      toDark: 'Cambiar a modo oscuro',
      menu: 'Abrir o cerrar el menú',
      lang: 'Switch to English',
      motionPause: 'Pausar el movimiento del fondo',
      motionPlay: 'Reanudar el movimiento del fondo',
      musicPlay: 'Reproducir música de fondo',
      musicPause: 'Pausar música de fondo',
      musicError: 'No se pudo cargar la música ahora mismo. Inténtalo más tarde.',
    },
    hero: {
      role: 'Desarrollador web independiente en Georgia, EE. UU.',
      headline: 'Sitios web modernos para negocios en crecimiento.',
      intro:
        'Diseño y desarrollo sitios a medida para pequeños negocios, en español e inglés y con precios a la vista. También creé Onda, un reproductor de música gratis para Windows.',
      ctaQuote: 'Cotización gratis',
      ctaWork: 'Ver mi trabajo',
      hiring: '¿Estás contratando? Busco una pasantía o un puesto de medio tiempo en desarrollo web o soporte técnico.',
      experience: 'Formación y experiencia',
      skills: 'Habilidades',
      resume: 'Currículum',
      scroll: 'Ir a servicios y precios',
    },
    services: {
      title: 'Servicios y precios',
      intro: 'Precios de introducción para pequeños negocios. Cada sitio se diseña para tu negocio, funciona bien en el celular y hablas directamente conmigo de principio a fin.',
      items: [
        {
          id: 'essential',
          name: 'Sitio web Esencial',
          price: '$199',
          summary: 'Lo que tus clientes necesitan para encontrarte y contactarte.',
          features: [
            'Sitio web de una página, a medida',
            'Diseño adaptado al celular',
            'Información y servicios del negocio',
            'Enlaces de contacto y redes sociales',
            'SEO básico en la página',
            'Una ronda de cambios',
          ],
          cta: 'Elegir Esencial',
        },
        {
          id: 'professional',
          name: 'Sitio web Profesional',
          price: '$349',
          summary: 'Más espacio para mostrar tu trabajo y explicar lo que haces.',
          features: [
            'Todo lo incluido en Esencial',
            'Hasta cinco páginas',
            'Formulario de contacto',
            'Galería de proyectos o servicios',
            'Integración con Google Maps',
            'Dos rondas de cambios',
          ],
          cta: 'Elegir Profesional',
        },
        {
          id: 'care',
          name: 'Mantenimiento web',
          price: '$25',
          period: '/mes',
          summary: 'Ayuda después del lanzamiento, solo si la quieres.',
          features: [
            'Mantenimiento opcional',
            'Hasta 30 minutos de cambios de contenido al mes',
            'Revisión del funcionamiento del sitio',
            'Soporte técnico básico',
          ],
          cta: 'Elegir Mantenimiento',
        },
      ],
      notes: [
        { term: 'Pago', detail: 'La mitad antes de empezar y la otra mitad cuando apruebas el sitio, antes de publicarlo. No hay suscripción obligatoria y el mantenimiento es opcional.' },
        { term: 'Entrega', detail: 'Te confirmo la fecha de entrega por escrito con la cotización, antes de que pagues nada.' },
        { term: 'Hosting y dominio', detail: 'Tú eliges y pagas el hosting y el dominio, y yo publico el sitio allí.' },
        { term: 'El sitio es tuyo', detail: 'Después del pago final recibes el código y los archivos. Las cuentas de hosting y dominio están a tu nombre.' },
        { term: 'Se cotiza aparte', detail: 'Servicios de pago de terceros, funciones avanzadas y cambios adicionales. Ves el costo antes de aceptarlo.' },
        { term: '¿Necesitas otra cosa?', detail: 'Descríbela en el formulario y te doy un precio como proyecto a medida.', link: 'Pedir un proyecto a medida' },
      ],
    },
    quote: {
      title: 'Pide una cotización gratis',
      text: 'Cuéntame sobre tu negocio y lo que necesitas. Te respondo personalmente, en español o en inglés, con un precio y las preguntas que tenga.',
      labels: {
        name: 'Nombre completo',
        business: 'Nombre del negocio',
        email: 'Correo electrónico',
        phone: 'Teléfono',
        website: 'Sitio web actual',
        service: 'Servicio de interés',
        description: 'Descripción del proyecto',
      },
      optional: '(opcional)',
      choose: 'Elige un servicio',
      services: {
        essential: 'Sitio web Esencial',
        professional: 'Sitio web Profesional',
        care: 'Mantenimiento web',
        custom: 'Proyecto a medida',
      },
      descriptionHint: '¿A qué se dedica tu negocio y en qué debería ayudar el sitio web?',
      required: {
        name: 'Escribe tu nombre completo.',
        business: 'Escribe el nombre de tu negocio.',
        email: 'Escribe tu correo para poder responderte.',
        service: 'Elige un servicio.',
        description: 'Describe tu proyecto en una o dos frases.',
      },
      invalid: {
        email: 'Escribe un correo completo, como nombre@ejemplo.com.',
        phone: 'Escribe un teléfono de 7 a 15 dígitos o deja el campo vacío.',
        website: 'Escribe una dirección como minegocio.com o deja el campo vacío.',
        service: 'Elige un servicio.',
      },
      subject: 'Solicitud de cotización',
      how: '¿Prefieres WhatsApp? Se abre con tu mensaje ya escrito y tú presionas enviar allí.',
      send: 'Enviar solicitud',
      sending: 'Enviando…',
      sendWhatsapp: 'Continuar en WhatsApp',
      status: {
        sent: 'Tu solicitud fue enviada. Te responderé al correo que escribiste.',
        unchecked: 'Tu solicitud no se envió. La verificación contra spam no ha terminado. Si ves una casilla encima de los botones, márcala. Luego envíala otra vez, usa WhatsApp o escribe a',
        failed: 'Tu solicitud no se envió. Tus respuestas siguen aquí. Inténtalo otra vez, usa WhatsApp o escribe a',
        whatsapp: 'Tu solicitud aún no se ha enviado. Presiona enviar en WhatsApp. Si no se abrió, usa el otro botón o escribe a',
      },
    },
    about: {
      title: 'Un poco sobre mí',
      paragraphs: [
        'Soy Sebastián, desarrollador bilingüe (inglés y español) de Marietta, Georgia. Me encanta tomar una idea y convertirla en algo real que funcione, desde el sitio web del negocio de limpieza de mi familia, hecho desde cero, hasta Onda, un reproductor de música para Windows, y el juego que estoy creando en Roblox Studio.',
        'En enero de 2027 empiezo un título técnico (Associate of Applied Science) en Programación de Computadoras en Chattahoochee Technical College.',
        'Antes de meterme de lleno en la programación trabajé en recepción de hotel y en call centers, así que hablar con la gente y mantenerme organizado bajo presión me sale natural. Soy relajado y amigable, pero me tomo el trabajo en serio.',
      ],
      stats: [
        { value: '3', label: 'Idiomas que hablo' },
        { value: '2018', label: 'Armando PCs desde' },
      ],
    },
    skills: {
      title: 'Habilidades y herramientas',
      hint: 'Pasa el cursor sobre una habilidad o selecciónala para ver más.',
      groups: [
        {
          title: 'Tecnología',
          skills: [
            { name: 'Desarrollo web', detail: 'Sitios web adaptables, hechos desde cero, que se ven bien en cualquier pantalla.' },
            { name: 'HTML / CSS', detail: 'Código limpio, diseños modernos y animaciones suaves como las de esta página.' },
            { name: 'JavaScript', detail: 'Hacer páginas interactivas, y perseguir errores hasta que se rindan.' },
            { name: 'React', detail: 'Lo usé en este sitio y, con TypeScript, en el reproductor de música Onda.' },
            { name: 'Lua', detail: 'Sistemas de juego y scripts para mi juego en Roblox Studio.' },
            { name: 'Java', detail: 'Programación orientada a objetos y la lógica detrás de escena.' },
            { name: 'Diseño UI', detail: 'Ojo perfeccionista para los detalles y mucha creatividad, para interfaces que se sienten bien.' },
            { name: 'Modelado 3D · Blender', detail: 'Modelos y recursos para juegos y proyectos visuales.' },
            { name: 'Programación con IA', detail: 'Con estas herramientas construí Onda; después probé las betas, documenté errores y decidí qué corregir.' },
          ],
        },
        {
          title: 'Todo lo demás',
          skills: [
            { name: 'Hardware y soporte de Windows', detail: 'Armado y mejora de equipos, instalación de Windows y controladores, ajustes de BIOS y solución de problemas.' },
            { name: 'Hojas de cálculo en Excel', detail: 'Tablas dinámicas, gráficos y convertir datos desordenados en algo claro.' },
            { name: 'Pensamiento analítico', detail: 'Dividir los problemas grandes en pequeños y encontrar la solución más simple.' },
            { name: 'Bilingüe', detail: 'Español nativo, inglés fluido, y algo de portugués.' },
          ],
        },
      ],
    },
    projects: {
      title: 'Proyectos',
      visit: 'Visitar el sitio',
      releases: 'Versiones en GitHub',
      groups: { commercial: 'Sitios para negocios', personal: 'Proyectos personales' },
      items: [
        {
          type: 'personal',
          title: 'Onda Music',
          image: { src: ondaScreenshot, width: 1280, height: 700, alt: 'Onda Music reproduciendo una canción, con su visualizador, playlists y biblioteca' },
          status: 'Beta gratuita',
          url: 'https://onda-music-9r6.pages.dev/',
          releases: ONDA_RELEASES,
          description:
            'Un reproductor de música gratis para Windows que funciona sin internet ni cuenta. Lo construí con herramientas de programación con IA, probé cada beta y decidí qué corregir según los comentarios de quienes la probaron.',
          highlights: [
            'Playlists, seis visualizadores y controles separados de velocidad y tono',
            'Corregí importaciones duplicadas y bibliotecas que desaparecían al reiniciar',
            'Versiones beta públicas en GitHub y un sitio web bilingüe',
          ],
          tags: ['React', 'TypeScript', 'Tauri', 'Herramientas de IA'],
        },
        {
          type: 'personal',
          title: 'Mi juego de Roblox',
          status: 'Todavía en desarrollo',
          description:
            'Mi propio juego original, hecho en Roblox Studio. Programo la jugabilidad en Lua, creo los modelos 3D en Blender y uso Java para parte de la lógica detrás de escena. Es un proyecto personal que mejora cada semana.',
          highlights: ['Sistemas de juego programados en Lua', 'Modelos 3D propios hechos en Blender', 'Muchas pruebas (y muchos arreglos)'],
          tags: ['Roblox Studio', 'Lua', 'Blender', 'Java'],
        },
        {
          type: 'commercial',
          title: 'CF Clean and Shine',
          image: { src: cfScreenshot, width: 1280, height: 665, alt: 'Página de inicio del sitio de CF Clean and Shine' },
          status: 'En línea',
          url: CF_SITE,
          description:
            'El negocio familiar de limpieza residencial. Construí el sitio web desde cero y me encargo de todo lo digital: las cuentas, el perfil de Google y las redes sociales.',
          highlights: [
            'Diseñé y construí el sitio web desde cero',
            'Mantengo al día el Perfil de Empresa en Google: horarios, servicios y contacto',
            'Creo publicaciones en redes sociales para atraer nuevos clientes',
          ],
          tags: ['Desarrollo web', 'HTML / CSS', 'JavaScript', 'Marketing digital'],
        },
      ],
    },
    experience: {
      title: 'Formación y experiencia',
      items: [
        { role: 'Associate of Applied Science en Programación de Computadoras', place: 'Chattahoochee Technical College', time: 'Desde enero de 2027, graduación prevista en 2029', detail: 'Estudiante de nuevo ingreso.' },
        { role: 'Armado y reparación de PCs', place: 'Personal', time: '2018 – Presente', detail: 'Equipos AMD AM4/AM5 a medida, mejoras, ajustes de BIOS y solución de problemas.' },
        { role: 'Recepcionista', place: 'Hotel', time: '6 meses', detail: 'Check-in, reservas, agendas y atención a huéspedes en inglés y español.' },
        { role: 'Representante de call center', place: 'Servicio al cliente', time: '6 meses', detail: 'Muchas llamadas y muchos clientes contentos: soporte bilingüe y registros cuidadosos.' },
        { role: 'Mesero', place: 'Servicio al cliente', time: '', detail: 'Atención amable y trabajo en equipo en un lugar con mucho movimiento.' },
      ],
    },
    contact: {
      title: '¿Buscas desarrollador o quieres conversar?',
      text: 'Escríbeme por WhatsApp o mándame un correo. Normalmente respondo rápido, en español o en inglés.',
    },
    footer: { thanks: '¡Gracias por pasar!', top: 'Volver arriba' },
  },
};
