/* Homepage-only interactions. Existing Skillora script.js remains unchanged. */
(function () {
    const menuButton = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.home-nav .nav-links');

    if (menuButton && navLinks) {
        menuButton.addEventListener('click', function () {
            const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
            menuButton.setAttribute('aria-expanded', String(!isOpen));
            navLinks.classList.toggle('open', !isOpen);
        });

        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navLinks.classList.remove('open');
                menuButton.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Smooth in-page navigation without changing the destination links.
    document.querySelectorAll('.home-page .nav-links a[href^="#"]').forEach(function (link) {
        link.addEventListener('click', function (event) {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                history.replaceState(null, '', link.getAttribute('href'));
            }
        });
    });

    // Highlight the current section in the navigation while scrolling.
    const sections = ['home', 'about', 'features', 'contact']
        .map(function (id) { return document.getElementById(id); })
        .filter(Boolean);
    const sectionLinks = document.querySelectorAll('.home-page .nav-links a[href^="#"]');

    if ('IntersectionObserver' in window && sections.length) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                sectionLinks.forEach(function (link) {
                    link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
                });
            });
        }, { rootMargin: '-30% 0px -55% 0px', threshold: 0 });

        sections.forEach(function (section) { observer.observe(section); });
    }
})();
