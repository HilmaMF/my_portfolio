// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinkItems = document.querySelectorAll('.nav-links a[href^="#"]');

const setActiveLink = (sectionId) => {
    navLinkItems.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${sectionId}`;
        link.classList.toggle('active', isActive);
    });
};

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

navLinkItems.forEach((link) => {
    link.addEventListener('click', () => {
        if (navLinks) navLinks.classList.remove('active');
        const targetId = link.getAttribute('href')?.replace('#', '');
        if (targetId) setActiveLink(targetId);
    });
});

const sections = document.querySelectorAll('section[id]');
if (sections.length > 0 && navLinkItems.length > 0) {
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                setActiveLink(entry.target.id);
            }
        });
    }, { rootMargin: '-40% 0px -45% 0px', threshold: 0 });

    sections.forEach((section) => navObserver.observe(section));
}

// Contact Form Mockup
const form = document.getElementById('contactForm');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thanks for reaching out! This is a demo, so no email was sent, but your message was received.');
        form.reset();
    });
}

const skillBars = document.querySelectorAll('.progress');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const progress = entry.target;
        const value = progress.getAttribute('data-progress') || '0';
        progress.style.width = `${value}%`;

        skillObserver.unobserve(progress);
    });
}, { threshold: 0.4 });

skillBars.forEach((bar) => {
    skillObserver.observe(bar);
});

const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}
