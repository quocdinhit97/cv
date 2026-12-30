(function () {
    const root = document.documentElement;
    const themeButton = document.getElementById('theme-button');
    const themeIcon = themeButton.querySelector('i');

    function showTheme(theme) {
        const dark = theme === 'dark';
        root.dataset.theme = theme;
        themeIcon.className = dark ? 'ri-sun-line' : 'ri-moon-line';
        themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    }

    showTheme(root.dataset.theme || 'light');

    themeButton.addEventListener('click', () => {
        const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        showTheme(next);
        try {
            localStorage.setItem('selected-theme', next);
        } catch (e) { /* storage blocked: the choice lasts for this visit only */ }
    });

    // Highlight the menu link of the section being read
    const links = [...document.querySelectorAll('.nav__link')];
    const sections = links.map(link => document.querySelector(link.getAttribute('href')));

    function markActive() {
        const line = window.innerHeight * 0.35;
        const atEnd = window.innerHeight + window.scrollY >= root.scrollHeight - 4;
        let active = -1;
        sections.forEach((section, i) => {
            if (section.getBoundingClientRect().top <= line) active = i;
        });
        if (atEnd) active = sections.length - 1;
        links.forEach((link, i) => {
            link.classList.toggle('active-link', i === active);
            if (i === active) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
    }

    window.addEventListener('scroll', markActive, { passive: true });
    window.addEventListener('resize', markActive);
    markActive();
})();
