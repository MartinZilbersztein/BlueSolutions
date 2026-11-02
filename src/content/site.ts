/**
 * Blue Solutions — site copy and translations.
 */

export const translations = {
  en: {
    meta: {
      title: "Blue Solutions — Software and technology development",
      description:
        "We build custom software, websites, applications, business systems, platforms, and automations for individuals, startups, and companies. We also develop our own digital products.",
    },
    navLabel: "Main navigation",
    mobileMenu: {
      open: "Open menu",
      close: "Close menu",
    },
    languageLabel: "Select language",
    whatsappLabel: "Contact us on WhatsApp",
    navLinks: [
      { label: "Needs", href: "#belief" },
      { label: "What we build", href: "#path" },
      { label: "How we work", href: "#piece" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
    hero: {
      title: "Ideas turned into\nreal solutions.",
      subtitle:
        "We develop software, applications, websites, systems, and automations to solve needs for individuals, startups, and companies.",
      continue: "See what you can build",
      contact: "Talk to us",
      imageAlt: "Business team meeting around a table",
    },
    cta_text: "Get in touch",
    belief: {
      headline: "What would you like technology to make easier?",
      quote: "A useful solution starts with understanding the problem.",
      subtext:
        "We work with people and organizations that need a digital solution, whether they have a defined project or are still figuring out what to build.",
      problems: [
        "You have an idea for an app or digital product and want to explore how to make it real.",
        "Your business relies on several tools that do not work well together.",
        "You spend time on repetitive tasks that could be automated.",
        "You need a system to manage your business, or want to launch a digital product.",
      ],
    },
    pathSection: {
      heading: "What we do",
      sub: "We build custom software from scratch or adapt existing tools to fit your project. These are some of the areas we work in, not a closed list.",
      hint: "",
      groupLabel: "What we build",
      selectedIntro: "What we can build",
      selectedAction: "Tell us about your project",
      defaultPrompt: "Choose an area to see what we can make.",
      paths: [
        {
          id: "new",
          label: "Websites and platforms",
          short: "Websites, online stores, and digital platforms.",
          response:
            "We create business websites, online stores, and platforms tailored to your project. We can start from scratch or improve an existing product, adding the content and features it needs.",
        },
        {
          id: "repair",
          label: "Applications and custom systems",
          short: "Web and mobile apps, management systems, and software.",
          response:
            "We create web and mobile applications, business management systems, and custom software for individuals and companies. Together, we define the scope and the features your work or product needs.",
        },
        {
          id: "scale",
          label: "Automations and integrations",
          short: "Connected tools, APIs, and fewer manual tasks.",
          response:
            "We automate repetitive tasks and connect systems, services, and tools. Depending on the project, this can include integrations and APIs that move information without unnecessary manual steps.",
        },
      ],
    },
    faq: {
      title: "Frequently asked questions",
      subtitle: "A few things people often ask before getting started.",
      items: [
        {
          question: "What do you develop, and who do you work with?",
          answer:
            "We build websites, online stores, applications, platforms, custom systems, software, automations, and integrations. We work with individuals, entrepreneurs, and companies.",
        },
        {
          question: "Can you build an app from scratch?",
          answer:
            "Yes. We can build an app or another digital product from the ground up, agreeing on its scope and key features with you.",
        },
        {
          question: "Can I get in touch if I only have an idea?",
          answer:
            "Of course. You do not need a detailed specification. Tell us what you have in mind and we can discuss what kind of solution might make sense.",
        },
        {
          question: "How much does a project cost?",
          answer:
            "The cost depends on the project's scope and features. Once we understand what you need, we can prepare a proposal.",
        },
        {
          question: "How long does development take?",
          answer:
            "Timing depends on the project's scope and features. Once we know more, we can estimate a schedule.",
        },
        {
          question: "Do you provide maintenance and support?",
          answer:
            "We can discuss maintenance or support based on the project. Any ongoing work and its terms are agreed separately.",
        },
        {
          question: "Who owns the finished development?",
          answer:
            "It depends on the project. We can clarify ownership and usage terms when agreeing on the proposal.",
        },
      ],
    },
    contact: {
      title: "Tell us what you have in mind",
      subtitle:
        "You don't need to have everything figured out. Tell us what you need, and we'll work it out together.",
      submitLabel: "Message us on WhatsApp",
      policy: "Prefer a quick conversation? You can also reach us on WhatsApp.",
      projectTypes: [
        "Website or online store",
        "Application, platform, or custom system",
        "Automation or integration",
        "Idea for a digital product",
        "Improve or connect an existing solution",
        "I am still deciding",
      ],
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailOrPhoneLabel: "Email or phone number",
      emailOrPhonePlaceholder: "you@email.com or +1 555 123 4567",
      projectTypeLabel: "What would you like to develop?",
      projectTypePlaceholder: "Choose an option",
      messageLabel: "Tell us a little more",
      messagePlaceholder:
        "What would you like to build, improve, or make easier?",
      submitButtonLabel: "Send message",
      sendingLabel: "Sending...",
      successTitle: "Thanks for getting in touch.",
      successMessage: "We have received your message.",
      errorTitle: "We could not send your message",
      configurationErrorTitle: "The contact form could not send your message",
      configurationErrorMessage:
        "Please check the SMTP settings or contact us on WhatsApp.",
      setupInstructionsTitle: "Setup instructions",
      setupInstructions: [
        "Copy .env.example to .env.local.",
        "Add the SMTP settings for your email provider.",
        "Restart the development server.",
      ],
      retryLabel: "Try again",
      validationIntro: "Please correct the following errors:",
      sendError: "Please try again in a moment or contact us on WhatsApp.",
      nameRequired: "Please enter your name.",
      emailOrPhoneRequired: "Please enter your email or phone number.",
      invalidEmailOrPhone: "Enter a valid email address or phone number.",
      projectTypeRequired: "Please choose a project type.",
    },
    footer: {
      motto: "Technology that solves real problems.",
      contact: {
        title: "Contact",
        email: "hello.bluesolutions@gmail.com",
        phone: "+54 9 11 7058-0326",
        instagram: "@bluesolutions.tech",
      },
      footerNavLabel: "Footer navigation",
      social: [
        {
          label: "Instagram",
          href: "https://www.instagram.com/bluesolutions.tech",
        },
        { label: "YouTube", href: "https://www.youtube.com/bluesolutionstech" },
        { label: "TikTok", href: "https://tiktok.com/@blue.solutions.tech" },
        {
          label: "LinkedIn",
          href: "https://www.linkedin.com/company/blue-solutions-tech",
        },
        { label: "WhatsApp", href: "https://wa.me/5491170580326" },
      ],
      legal: "© {year} Blue Solutions. All rights reserved.",
    },
  },
  es: {
    meta: {
      title: "Blue Solutions — Desarrollo de software y tecnología",
      description:
        "Desarrollamos software, sitios web, aplicaciones, sistemas a medida, plataformas y automatizaciones para personas, emprendimientos y empresas. También creamos productos digitales propios.",
    },
    navLabel: "Navegación principal",
    mobileMenu: {
      open: "Abrir menú",
      close: "Cerrar menú",
    },
    languageLabel: "Elegir idioma",
    whatsappLabel: "Contactanos por WhatsApp",
    navLinks: [
      { label: "Necesidades", href: "#belief" },
      { label: "Qué hacemos", href: "#path" },
      { label: "Cómo trabajamos", href: "#piece" },
      { label: "Preguntas", href: "#faq" },
      { label: "Contacto", href: "#contact" },
    ],
    hero: {
      title: "Convertimos ideas en soluciones.",
      subtitle:
        "Somos una empresa de desarrollo tecnológico. Creamos software, aplicaciones, sitios web, sistemas y automatizaciones para resolver necesidades de personas, emprendimientos y empresas.",
      continue: "Mirá qué podemos hacer",
      contact: "Hablemos de tu proyecto",
      imageAlt: "Equipo de trabajo reunido alrededor de una mesa",
    },
    cta_text: "Contactanos",
    belief: {
      headline: "¿Qué necesitás resolver con tecnología?",
      quote: "Una buena solución empieza por entender el problema.",
      subtext:
        "Acompañamos a personas y organizaciones con proyectos definidos y a quienes todavía están pensando cómo resolver lo que necesitan.",
      problems: [
        "Tenés una idea para una aplicación o un producto digital y querés explorar cómo hacerla realidad.",
        "En tu negocio usan varias herramientas que no se integran entre sí.",
        "Perdés tiempo en tareas repetitivas que podrían automatizarse.",
        "Necesitás un sistema para administrar tu actividad o querés lanzar un producto digital.",
      ],
    },
    pathSection: {
      heading: "Qué hacemos",
      sub: "Creamos software a medida desde cero o adaptamos herramientas existentes a cada proyecto. Estas son algunas de nuestras áreas de trabajo, no un catálogo cerrado.",
      hint: "",
      groupLabel: "Qué hacemos",
      selectedIntro: "Algunas opciones",
      selectedAction: "Contanos sobre tu proyecto",
      defaultPrompt: "Elegí un área para ver qué podemos hacer.",
      paths: [
        {
          id: "new",
          label: "Web y plataformas digitales",
          short: "Sitios web, tiendas online y plataformas.",
          response:
            "Creamos sitios institucionales, tiendas online y plataformas a medida. Podemos empezar desde cero o mejorar un producto existente con los contenidos y las funciones que necesita.",
        },
        {
          id: "repair",
          label: "Aplicaciones y sistemas a medida",
          short: "Apps web y móviles, sistemas de gestión y software.",
          response:
            "Hacemos aplicaciones web y móviles, sistemas de gestión y software a medida para personas y empresas. Definimos con vos el alcance y las funciones que necesita tu actividad o producto.",
        },
        {
          id: "scale",
          label: "Automatizaciones e integraciones",
          short: "Herramientas conectadas, APIs y menos trabajo manual.",
          response:
            "Automatizamos tareas repetitivas y conectamos sistemas, servicios y herramientas. Según el caso, integramos APIs para que la información circule sin pasos manuales innecesarios.",
        },
      ],
    },
    faq: {
      title: "Preguntas frecuentes",
      subtitle: "Algunas dudas habituales antes de empezar.",
      items: [
        {
          question: "¿Qué tipo de proyectos hacen y con quiénes trabajan?",
          answer:
            "Hacemos sitios web, tiendas online, aplicaciones, plataformas, sistemas a medida, automatizaciones e integraciones. Trabajamos con personas, emprendimientos y empresas.",
        },
        {
          question: "¿Pueden crear una aplicación desde cero?",
          answer:
            "Sí. Acordamos para qué la necesitás, qué funciones son prioritarias y cuál será el alcance del proyecto.",
        },
        {
          question: "¿Puedo consultar si todavía tengo solo una idea?",
          answer:
            "Sí. Contanos qué te gustaría resolver; no hace falta que tengas requisitos técnicos ni un plan cerrado.",
        },
        {
          question: "¿Cuánto cuesta un proyecto?",
          answer:
            "El presupuesto depende del alcance y las funciones del proyecto. Cuando conozcamos lo que necesitás, podemos preparar una propuesta.",
        },
        {
          question: "¿Cuánto tiempo lleva un proyecto?",
          answer:
            "El plazo depende del alcance y las funciones. Cuando conozcamos el proyecto, podemos estimar un cronograma.",
        },
        {
          question: "¿Ofrecen mantenimiento y soporte?",
          answer:
            "Lo evaluamos en cada caso. Si hace falta, acordamos el mantenimiento o soporte y sus condiciones por separado.",
        },
        {
          question: "¿Quién conserva la propiedad del desarrollo?",
          answer:
            "Depende del proyecto. Conversamos sobre la propiedad y las condiciones de uso al definir la propuesta.",
        },
      ],
    },
    contact: {
      title: "Contanos qué tenés en mente",
      subtitle:
        "No hace falta que tengas todo definido. Contanos qué necesitás y lo vemos juntos.",
      submitLabel: "Escribinos por WhatsApp",
      policy:
        "¿Preferís conversar directamente? También podés escribirnos por WhatsApp.",
      projectTypes: [
        "Sitio web o tienda online",
        "Aplicación, plataforma o sistema a medida",
        "Automatización o integración",
        "Idea para un producto digital",
        "Mejorar o conectar una solución existente",
        "Todavía lo estoy definiendo",
      ],
      nameLabel: "Nombre",
      namePlaceholder: "Tu nombre",
      emailOrPhoneLabel: "Email o teléfono",
      emailOrPhonePlaceholder: "tu@email.com o +54 9 11 1234-5678",
      projectTypeLabel: "¿Qué te gustaría desarrollar?",
      projectTypePlaceholder: "Elegí una opción",
      messageLabel: "Contanos un poco más",
      messagePlaceholder: "¿Qué te gustaría crear, mejorar o hacer más fácil?",
      submitButtonLabel: "Enviar mensaje",
      sendingLabel: "Enviando...",
      successTitle: "Gracias por escribirnos.",
      successMessage: "Recibimos tu mensaje.",
      errorTitle: "No pudimos enviar tu mensaje",
      configurationErrorTitle: "No pudimos enviar tu mensaje",
      configurationErrorMessage:
        "Revisá la configuración SMTP o escribinos por WhatsApp.",
      setupInstructionsTitle: "Pasos para configurarlo",
      setupInstructions: [
        "Copiá .env.example como .env.local.",
        "Completá los datos SMTP de tu proveedor de correo.",
        "Reiniciá el servidor de desarrollo.",
      ],
      retryLabel: "Intentar de nuevo",
      validationIntro: "Revisá estos datos:",
      sendError: "Probá de nuevo en un momento o escribinos por WhatsApp.",
      nameRequired: "Ingresá tu nombre.",
      emailOrPhoneRequired: "Ingresá tu email o teléfono.",
      invalidEmailOrPhone: "Ingresá un email o teléfono válido.",
      projectTypeRequired: "Elegí el tipo de proyecto.",
    },
    footer: {
      motto: "Tecnología pensada para resolver problemas reales.",
      contact: {
        title: "Contacto",
        email: "hello.bluesolutions@gmail.com",
        phone: "+54 9 11 7058-0326",
        instagram: "@bluesolutions.tech",
      },
      footerNavLabel: "Navegación del pie de página",
      social: [
        {
          label: "Instagram",
          href: "https://www.instagram.com/bluesolutions.tech",
        },
        { label: "YouTube", href: "https://www.youtube.com/bluesolutionstech" },
        { label: "TikTok", href: "https://tiktok.com/@blue.solutions.tech" },
        {
          label: "LinkedIn",
          href: "https://www.linkedin.com/company/blue-solutions-tech",
        },
        { label: "WhatsApp", href: "https://wa.me/5491170580326" },
      ],
      legal: "© {year} Blue Solutions. Todos los derechos reservados.",
    },
  },
} as const;

export const site = {
  name: "Blue Solutions",
  shortName: "Blue",
  tagline: "Software y tecnología a medida",
  description:
    "Desarrollamos software, sitios web, aplicaciones, sistemas a medida, plataformas y automatizaciones para personas, emprendimientos y empresas. También creamos productos digitales propios.",
  logo: {
    src: "/img/logo.png",
    alt: "Logo de Blue Solutions",
  },
  email: {
    recipients: ["hello.bluesolutions@gmail.com", "contact@bluesolutions.ar"],
    from: "noreply@bluesolutions.ar",
    subject: "New form submission from website",
  },
} as const;

export type PathId = "new" | "repair" | "scale";
