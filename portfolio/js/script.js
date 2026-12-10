(() => {
    const toggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.mobile-menu');
    const nav = document.querySelector('.main-nav');

    // Den samme navigation følger dialogen på mobil og headeren på desktop.
    // showModal gør baggrunden inaktiv. Tab skifter direkte mellem yderpunkterne.
    if (toggle && menu && nav && typeof menu.showModal === 'function') {
        const desktop = window.matchMedia('(min-width: 992px)');
        const closeButton = menu.querySelector('.menu-close');

        const closeMenu = () => {
            if (menu.open) menu.close();
            toggle.setAttribute('aria-expanded', 'false');
        };

        const syncLayout = () => {
            const activeLink = nav.contains(document.activeElement) ? document.activeElement : null;
            closeMenu();

            if (desktop.matches) {
                menu.before(nav);
                toggle.hidden = true;
                activeLink?.focus();
            } else {
                menu.append(nav);
                toggle.hidden = false;
                if (activeLink) toggle.focus();
            }
        };

        toggle.addEventListener('click', () => {
            if (desktop.matches || menu.open) return;
            menu.showModal();
            toggle.setAttribute('aria-expanded', 'true');
            closeButton.focus();
        });

        closeButton.addEventListener('click', closeMenu);
        menu.addEventListener('cancel', (event) => {
            event.preventDefault();
            closeMenu();
        });
        menu.addEventListener('close', () => {
            if (!menu.open && !desktop.matches) toggle.focus();
        });
        menu.addEventListener('keydown', (event) => {
            if (event.key !== 'Tab') return;
            const lastLink = nav.querySelector('li:last-child a');
            const wrapBack = event.shiftKey && document.activeElement === closeButton;
            const wrapForward = !event.shiftKey && document.activeElement === lastLink;
            if (wrapBack || wrapForward) {
                event.preventDefault();
                (wrapBack ? lastLink : closeButton).focus();
            }
        });

        // Et klik på selve baggrunden har koordinater uden for dialogens boks.
        menu.addEventListener('click', (event) => {
            if (event.target !== menu) return;
            const bounds = menu.getBoundingClientRect();
            if (event.clientX < bounds.left || event.clientX > bounds.right ||
                event.clientY < bounds.top || event.clientY > bounds.bottom) {
                closeMenu();
            }
        });

        nav.addEventListener('click', (event) => {
            if (event.target.closest('a')) closeMenu();
        });
        window.addEventListener('pagehide', closeMenu);
        desktop.addEventListener('change', syncLayout);
        syncLayout();
    }

    // Når listen kommer ind i synsfeltet, starter CSS sekvensen én gang.
    const skills = document.querySelector('.skills-list');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (skills && 'IntersectionObserver' in window && !reducedMotion.matches) {
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            skills.classList.replace('skills-list--pending', 'skills-list--revealed');
            observer.disconnect();
        }, { threshold: 0.2 });

        skills.classList.add('skills-list--pending');
        observer.observe(skills);
    }

    // Den eksplicitte pause kan bruges med både tastatur og berøring.
    const marquee = document.querySelector('.footer-marquee');
    const pause = marquee?.querySelector('.marquee-toggle');
    if (pause) {
        pause.hidden = false;
        pause.addEventListener('click', () => {
            const paused = marquee.classList.toggle('footer-marquee--paused');
            pause.setAttribute('aria-pressed', String(paused));
            pause.textContent = paused ? '▶' : 'Ⅱ';
        });
    }
})();
