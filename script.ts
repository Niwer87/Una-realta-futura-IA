type MessageType = 'success' | 'error';

const hamburger = document.getElementById('hamburger') as HTMLElement | null;
const navLinks = document.querySelector('.nav-links') as HTMLElement | null;
const navbar = document.querySelector('.navbar') as HTMLElement | null;

const contactForm = document.getElementById('contact-form') as HTMLFormElement | null;
const formMessage = document.getElementById('form-message') as HTMLDivElement | null;

hamburger?.addEventListener('click', () => {
    navLinks?.classList.toggle('active');

    const expanded = hamburger.getAttribute('aria-expanded') === 'true';

    hamburger.setAttribute('aria-expanded', (!expanded).toString());
});

document.querySelectorAll<HTMLAnchorElement>('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks?.classList.remove('active');
        hamburger?.setAttribute('aria-expanded', 'false');
    });
});

const showMessage = (message: string, type: MessageType): void => {
    if (!formMessage) return;

    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
};

const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

contactForm?.addEventListener('submit', (e: SubmitEvent) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const values = Object.fromEntries(formData.entries());

    const empty = Object.values(values).some(
        value => value.toString().trim() === ''
    );

    if (empty) {
        showMessage('Compila tutti i campi.', 'error');
        return;
    }

    const email = values.email?.toString() || '';

    if (!validateEmail(email)) {
        showMessage('Inserisci una email valida.', 'error');
        return;
    }

    showMessage('Messaggio inviato con successo!', 'success');

    contactForm.reset();

    setTimeout(() => {
        if (formMessage) formMessage.style.display = 'none';
    }, 4000);
});

document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        const href = anchor.getAttribute('href');

        if (!href || href === '#') return;

        const target = document.querySelector(href);

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

const revealItems = document.querySelectorAll<HTMLElement>(
    '.hero-info-card,.app-card,.ethics-card,.timeline-content,.type-card,.future-item,.stat-card'
);

const revealObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const el = entry.target as HTMLElement;

            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';

            revealObserver.unobserve(el);
        });
    },
    {
        threshold: 0.15
    }
);

revealItems.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'all .7s ease';

    revealObserver.observe(el);
});

const animateCounter = (
    element: HTMLElement,
    target: number,
    duration = 2000
): void => {
    let start = 0;

    const increment = target / (duration / 16);

    const update = (): void => {
        start += increment;

        if (start >= target) {
            element.textContent = target.toString();
            return;
        }

        element.textContent = Math.floor(start).toString();

        requestAnimationFrame(update);
    };

    update();
};

const statsSection = document.querySelector('.stats');

const statsObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const counters = entry.target.querySelectorAll<HTMLElement>('h3');

            counters.forEach(counter => {
                const text = counter.textContent || '';
                const number = parseInt(text.replace(/\D/g, ''));

                if (!isNaN(number)) {
                    animateCounter(counter, number);
                }
            });

            statsObserver.unobserve(entry.target);
        });
    },
    {
        threshold: 0.4
    }
);

if (statsSection) {
    statsObserver.observe(statsSection);
}

window.addEventListener('scroll', () => {
    if (!navbar) return;

    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(15,23,42,.9)';
        navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,.2)';
    } else {
        navbar.style.background = 'rgba(15,23,42,.7)';
        navbar.style.boxShadow = 'none';
    }
});

const hero = document.querySelector('.hero') as HTMLElement | null;

window.addEventListener('scroll', () => {
    if (!hero) return;

    const scroll = window.scrollY;

    hero.style.backgroundPositionY = `${scroll * 0.4}px`;
});

document.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
        navLinks?.classList.remove('active');
        hamburger?.setAttribute('aria-expanded', 'false');
    }
});

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

document.body.style.opacity = '0';
document.body.style.transition = 'opacity .6s ease';

console.log(
    '%c✨ AI Future Experience',
    'color:#8b5cf6;font-size:20px;font-weight:700;'
);

console.log(
    '%cIntelligenza Artificiale Premium',
    'color:#38bdf8;font-size:13px;'
);