// ============================================
// Shared header & footer
// Needs only <header id="site-header"> and <footer id="site-footer"> in the page.
// ============================================
(() => {
    // Folder that contains /js, computed from this script's own URL.
    // Works on file://, a domain, or a sub-folder, from any page depth.
    const root = new URL('../', document.currentScript.src).href;

        // Keep header/footer text hidden until the fonts are ready (no size "jump")
        const html = document.documentElement;
        html.classList.add('fonts-pending');
        const fontsReady = () => html.classList.remove('fonts-pending');
    
        if (document.fonts && document.fonts.load) {
            Promise.all([
                document.fonts.load('600 1.7rem "Cormorant Infant"'),
                document.fonts.load('1rem "Lisu Bosa"')
            ]).then(fontsReady, fontsReady);
            setTimeout(fontsReady, 1500);   // safety: never stay hidden longer than this
        } else {
            fontsReady();
        }

        // Make sure the header/footer fonts are loaded, whatever the page includes
        if (!document.querySelector('link[href*="Cormorant+Infant"]')) {
            const fonts = document.createElement('link');
            fonts.rel = 'stylesheet';
            fonts.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Infant:wght@400;600&family=Lisu+Bosa:wght@200;400;700&display=swap';
            document.head.appendChild(fonts);
        }

    const header = document.getElementById('site-header');
    if (header) {
        header.classList.add('site-header');
        header.innerHTML = `
            <div class="site-header__inner">
                <a class="site-name" href="${root}index.html">Nairi Nikoghosian</a>

                <nav class="site-nav" aria-label="Navigation principale">
                <a href="${root}pages/about.html" data-i18n="nav.about">À propos</a>
                <a href="${root}cv/Nairi-Nikoghosian-CV-FR.pdf"
                data-cv-fr="${root}cv/Nairi-Nikoghosian-CV-FR.pdf"
                data-cv-en="${root}cv/Nairi-Nikoghosian-CV-EN.pdf"
                target="_blank" rel="noopener"
                data-i18n="nav.cv">CV</a>
                    <a href="${root}pages/contact.html" data-i18n="nav.contact">Contact</a>

                    <div class="lang" role="group" aria-label="Langue / Language">
                        <button type="button" data-lang="fr" aria-pressed="true">FR</button>
                        <span aria-hidden="true">|</span>
                        <button type="button" data-lang="en" aria-pressed="false">EN</button>
                    </div>
                </nav>
            </div>
        `;
    }

    const footer = document.getElementById('site-footer');
    if (footer) {
        footer.classList.add('site-footer');
        footer.innerHTML = `
            <div class="site-footer__inner">
                <p>
                    <a href="https://www.linkedin.com/in/nairi-n-33179832/" target="_blank" rel="noopener">LinkedIn</a> ·
                    <a href="https://github.com/Nanako978" target="_blank" rel="noopener">GitHub</a> ·
                    <a href="mailto:nnikoghosian@gmail.com">Email</a>
                </p>
                <p>
                    <a href="${root}pages/mentions-legales.html" data-i18n="footer.legal">Mentions légales</a>
                    · © 2026 Nairi Nikoghosian
                </p>
            </div>
        `;
    }
})();