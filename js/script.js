// ============ FR / EN switch ============
// data-i18n          : the element's text is replaced from the dictionary below
// data-i18n-alt      : same, for image alt texts
// data-i18n-content  : same, for the content attribute (meta description)
// data-en / data-fr  : per-element texts written directly in the page
// data-alt-en        : English alt text written directly in the page
// data-content       : pages with two full versions (artsenal)
const translations = {
    fr: {
        'nav.about': 'À propos',
        'nav.cv': 'CV',
        'nav.contact': 'Contact',
        'hero.title': 'Je conçois des interfaces claires, soignées et efficaces, de la conception jusqu’à la mise en ligne.',
        'hero.text': 'Webdesigner et développeuse web avec un parcours en graphisme et une expérience professionnelle en animation 2D. Je gère les projets de A à Z : maquettes Figma, design system, développement et back-end PHP/SQL.',
        'hero.cta.projects': 'Voir mes projets',
        'hero.cta.contact': 'Me contacter',
        'hero.availability': 'Ouverte aux missions freelance et aux opportunités salariées.',
        'sec.web': 'Projets web',
        'sec.anim': 'Animation',
        'btn.case': 'Étude de cas',
        'btn.site': 'Voir le site ↗',
        'sushi.desc': 'Site de commande pour un restaurant imaginé de A à Z : identité, maquettes, panier en JavaScript et adresses guidées par l’API Géo.',
        'sushi.alt': 'Aperçu du site Le Sushi Chat',
        'pep.desc': 'Conception des maquettes sur Figma et création d’un design system, puis intégration sur Wix avec développement de fonctionnalités sur mesure en JavaScript (Velo).',
        'pep.alt': 'Aperçu du site de l’ar[T]senal',
        'plat.title': 'Études, plateforme de cours',
        'plat.desc': 'Plateforme de cours avec trois rôles (étudiant, professeur, administrateur) : maquettes Figma, back-end PHP (MVC) et base SQL. Projet validé par le jury RNCP.',
        'plat.alt': 'Aperçu de la plateforme pédagogique',
        'regen.desc': 'Série hebdomadaire d’animations 2D pour une chaîne d’information : personnages, animation, montage et son. Une animation par semaine, de l’idée à la diffusion.',
        'regen.alt': 'Image de la série d’animations CivilNet',
        'pep.tag': 'Projet client',
        'plat.tag': 'Projet de formation · titre RNCP',
        'sushi.tag': 'Projet de formation',
        'regen.tag': 'Projet professionnel · chaîne d’information',
        'home.pageTitle': 'Nairi Nikoghosian — Webdesigner et développeuse web',
        'home.metaDescription': 'Portfolio de Nairi Nikoghosian, webdesigner et développeuse web : conception et développement de sites web, de la maquette à la mise en ligne.',
        'regen.title': 'CivilNet, animation éditoriale',
        'footer.legal': 'Mentions légales',

        // About
        'about.pageTitle': 'À propos – Nairi Nikoghosian',
        'about.metaDescription': 'À propos de Nairi Nikoghosian, webdesigner et développeuse web.',
        'about.title': 'À propos',
        'about.intro': 'Je suis webdesigner et développeuse web. Je conçois des sites et des interfaces, de l’identité visuelle à l’intégration, en passant par l’ergonomie.',
        'about.work': 'Je crée des identités visuelles cohérentes et des interfaces claires, puis je les réalise moi-même : maquettes sur Figma, intégration en HTML, CSS et JavaScript, et back-end en PHP et SQL. Pour chaque projet, je cherche la solution adaptée à ses besoins et à ses contraintes.',
        'about.animation': 'Mon parcours part de l’animation 2D et de l’illustration, ce qui nourrit mon regard sur la composition, la couleur et le mouvement. J’ai aussi enseigné pendant de nombreuses années, ce qui m’a appris à expliquer clairement et à travailler avec des publics variés. Je parle français, anglais, arménien et persan.',

        // Contact
        'contact.pageTitle': 'Contact – Nairi Nikoghosian',
        'contact.metaDescription': 'Contactez Nairi Nikoghosian, webdesigner et développeuse web.',
        'contact.title': 'Contact',
        'contact.text': 'Vous pouvez me joindre à l’adresse',

        // Legal notice
        'legal.pageTitle': 'Mentions légales – Nairi Nikoghosian',
        'legal.metaDescription': 'Mentions légales du portfolio de Nairi Nikoghosian.',
        'legal.title': 'Mentions légales',
        'legal.publisherTitle': 'Éditeur du site',
        'legal.publisher': 'Le présent site est un portfolio personnel édité à titre non professionnel par Nairi Nikoghosian.',
        'legal.emailLabel': 'Email :',
        'legal.purpose': 'Ce site a pour objectif de présenter mon parcours, mes compétences et mes projets dans les domaines du webdesign, du développement front-end, de l’illustration et de l’animation 2D.',
        'legal.hostingTitle': 'Hébergement',
        'legal.hosting': 'Ce site est hébergé par GitHub Pages, un service proposé par GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.',
        'legal.dataTitle': 'Données personnelles',
        'legal.data': 'Ce site ne collecte pas de données personnelles à des fins propres et ne contient pas de formulaire de contact.',
        'legal.dataTechnical': 'Comme tout site web, il est susceptible de transmettre l’adresse IP des visiteurs à son hébergeur et aux services de polices de caractères qu’il utilise (Google Fonts). Ces services appliquent leurs propres politiques de confidentialité.',
        'legal.dataEmail': 'Le lien de contact présent sur le site utilise une adresse mailto et ouvre le logiciel ou service de messagerie configuré sur l’appareil de l’utilisateur. Le site ne traite pas directement les messages envoyés par ce moyen.',
        'legal.cookiesTitle': 'Cookies',
        'legal.cookies': 'Ce site n’utilise pas de cookies à des fins de suivi, de publicité ou d’analyse d’audience. Seul votre choix de langue est conservé dans le stockage local de votre navigateur.',
        'legal.externalTitle': 'Liens externes',
        'legal.external': 'Le site contient des liens vers des services externes, notamment LinkedIn et GitHub. En cliquant sur ces liens, l’utilisateur quitte le présent site et est soumis aux conditions d’utilisation et aux politiques de confidentialité des plateformes concernées.',
        'legal.propertyTitle': 'Propriété intellectuelle',
        'legal.property': 'Sauf indication contraire, les contenus présents sur ce site, notamment les textes, créations graphiques, illustrations, animations et éléments visuels, sont la propriété de Nairi Nikoghosian.',
        'legal.propertyUse': 'Toute reproduction, modification ou utilisation de ces contenus sans autorisation préalable est interdite, sous réserve des exceptions prévues par la loi.',
        'legal.projects': 'Les projets présentés dans ce portfolio peuvent appartenir à leurs clients, collaborateurs ou structures respectives. Leur présentation sur ce site a uniquement pour but de montrer mon travail et ma contribution aux projets concernés.',
        'legal.contactTitle': 'Contact',
        'legal.contact': 'Pour toute question concernant le contenu de ce site ou l’utilisation de ses éléments, vous pouvez me contacter à l’adresse suivante :',
        'legal.updated': 'Dernière mise à jour : novembre 2026'
    },

    en: {
        'nav.about': 'About',
        'nav.cv': 'Résumé',
        'nav.contact': 'Contact',
        'hero.title': 'I design and build clear, carefully crafted and effective websites — from concept to launch.',
        'hero.text': 'Web designer & developer with a background in graphic design and professional experience in 2D animation. I take projects end to end: Figma mockups, design system, development and PHP/SQL back-end.',
        'hero.cta.projects': 'See my work',
        'hero.cta.contact': 'Get in touch',
        'hero.availability': 'Open to freelance projects and employment opportunities.',
        'sec.web': 'Web projects',
        'sec.anim': 'Animation',
        'btn.case': 'Case study',
        'btn.site': 'Visit the site ↗',
        'sushi.desc': 'Ordering site for a restaurant imagined from A to Z: identity, mockups, JavaScript cart and addresses guided by the French government’s API Géo.',
        'sushi.alt': 'Preview of the Le Sushi Chat website',
        'pep.desc': 'Designed the mockups in Figma and created a design system, then built the site on Wix with custom features developed in JavaScript (Velo).',
        'pep.alt': 'Preview of the l’ar[T]senal website',
        'plat.title': 'Études, course platform',
        'plat.desc': 'Course platform with three roles (student, teacher, administrator): Figma mockups, PHP (MVC) back-end and SQL database. Validated by the RNCP jury.',
        'plat.alt': 'Preview of the teaching platform',
        'regen.desc': 'Weekly 2D animation series for a news channel: characters, animation, editing and sound. One animation a week, from idea to broadcast.',
        'regen.alt': 'Still from the CivilNet animation series',
        'pep.tag': 'Client project',
        'plat.tag': 'Training project · RNCP certification',
        'sushi.tag': 'Training project',
        'regen.tag': 'Professional project · news channel',
        'home.pageTitle': 'Nairi Nikoghosian — Web designer & web developer',
        'home.metaDescription': 'Portfolio of Nairi Nikoghosian, web designer and web developer: website design and development, from mockup to launch.',
        'regen.title': 'CivilNet, editorial animation',
        'footer.legal': 'Legal notice',

        // About
        'about.pageTitle': 'About – Nairi Nikoghosian',
        'about.metaDescription': 'About Nairi Nikoghosian, web designer and web developer.',
        'about.title': 'About',
        'about.intro': 'I’m a web designer and web developer. I design websites and interfaces, from visual identity and usability to front-end build.',
        'about.work': 'I create consistent visual identities and clear interfaces, then build them myself: Figma mockups, HTML, CSS and JavaScript front-end, and PHP and SQL back-end. For each project, I look for the solution that fits its needs and constraints.',
        'about.animation': 'My background starts in 2D animation and illustration, which shapes how I look at composition, color and movement. I also taught for many years, which taught me to explain things clearly and to work with varied audiences. I speak French, English, Armenian and Persian.',

        // Contact
        'contact.pageTitle': 'Contact – Nairi Nikoghosian',
        'contact.metaDescription': 'Get in touch with Nairi Nikoghosian, web designer and web developer.',
        'contact.title': 'Contact',
        'contact.text': 'You can reach me at',

        // Legal notice
        'legal.pageTitle': 'Legal notice – Nairi Nikoghosian',
        'legal.metaDescription': 'Legal notice for Nairi Nikoghosian’s portfolio.',
        'legal.title': 'Legal notice',
        'legal.publisherTitle': 'Site publisher',
        'legal.publisher': 'This website is a personal portfolio published on a non-professional basis by Nairi Nikoghosian.',
        'legal.emailLabel': 'Email:',
        'legal.purpose': 'The purpose of this website is to present my background, skills and projects in web design, front-end development, illustration and 2D animation.',
        'legal.hostingTitle': 'Hosting',
        'legal.hosting': 'This website is hosted by GitHub Pages, a service provided by GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States.',
        'legal.dataTitle': 'Personal data',
        'legal.data': 'This website does not collect personal data for its own purposes and does not contain a contact form.',
        'legal.dataTechnical': 'Like any website, it may transmit visitors’ IP addresses to its host and to the font services it uses (Google Fonts). These services apply their own privacy policies.',
        'legal.dataEmail': 'The contact link on the site uses a mailto address and opens the email application or service configured on the user’s device. The site does not directly process messages sent this way.',
        'legal.cookiesTitle': 'Cookies',
        'legal.cookies': 'This website does not use cookies for tracking, advertising or audience analysis. Only your language choice is stored in your browser’s local storage.',
        'legal.externalTitle': 'External links',
        'legal.external': 'The site contains links to external services, including LinkedIn and GitHub. By clicking these links, users leave this site and are subject to the terms of use and privacy policies of the platforms concerned.',
        'legal.propertyTitle': 'Intellectual property',
        'legal.property': 'Unless otherwise stated, the content of this site, including texts, graphic designs, illustrations, animations and visual elements, is the property of Nairi Nikoghosian.',
        'legal.propertyUse': 'Any reproduction, modification or use of this content without prior permission is prohibited, subject to the exceptions provided by law.',
        'legal.projects': 'The projects presented in this portfolio may belong to their respective clients, collaborators or organizations. Their presentation on this site is solely intended to showcase my work and my contribution to the projects concerned.',
        'legal.contactTitle': 'Contact',
        'legal.contact': 'For any question about the content of this site or the use of its elements, you can contact me at the following address:',
        'legal.updated': 'Last updated: November 2026'
    }
};

function setLanguage(lang) {
    const dict = translations[lang];
    if (!dict) return;

    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const text = dict[el.dataset.i18n];
        if (text) el.textContent = text;
    });

    // Attribute "content" (meta description)
    document.querySelectorAll('[data-i18n-content]').forEach(el => {
        const text = dict[el.dataset.i18nContent];
        if (text) el.setAttribute('content', text);
    });

    // Case-study pages: data-en (English) and optional data-fr (French).
    // The original page content is remembered as French when data-fr is absent.
    document.querySelectorAll('[data-en]').forEach(el => {
        if (el.dataset.fr === undefined) el.dataset.fr = el.innerHTML;
        const text = el.dataset[lang];
        if (text !== undefined) el.innerHTML = text;
    });

    // Image descriptions: data-alt-en, original alt kept as French
    document.querySelectorAll('[data-alt-en]').forEach(el => {
        if (el.dataset.altFr === undefined) el.dataset.altFr = el.alt;
        el.alt = lang === 'en' ? el.dataset.altEn : el.dataset.altFr;
    });

    // Pages with two full versions (artsenal)
    document.querySelectorAll('[data-content]').forEach(el => {
        el.hidden = el.dataset.content !== lang;
    });

    // CV: point the link to the PDF of the current language
    document.querySelectorAll('[data-cv-fr]').forEach(el => {
        el.href = lang === 'en' ? el.dataset.cvEn : el.dataset.cvFr;
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
        const text = dict[el.dataset.i18nAlt];
        if (text) el.alt = text;
    });

    document.querySelectorAll('.lang button').forEach(btn => {
        btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false');
    });

    try { localStorage.setItem('lang', lang); } catch (e) { /* storage unavailable */ }

    // Let page-specific scripts (e.g. etudes.js) react to the change
    document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang } }));
}

function getInitialLanguage() {
    try {
        const saved = localStorage.getItem('lang');
        if (saved && translations[saved]) return saved;
    } catch (e) { /* storage unavailable */ }
    return (navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

function initLanguageSwitcher() {
    document.querySelectorAll('.lang button').forEach(btn => {
        btn.addEventListener('click', () => {
            setLanguage(btn.dataset.lang);
        });
    });

    setLanguage(getInitialLanguage());
}

initLanguageSwitcher();