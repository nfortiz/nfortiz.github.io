const menu = document.querySelector('#primary-navigation');
const menuToggle = document.querySelector('#burger-menu');
const menuLinks = menu.querySelectorAll('a');

function setMenuOpen(isOpen) {
    menu.classList.toggle('is-active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
}

menuToggle.addEventListener('click', () => {
    setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
});

menuLinks.forEach(link => link.addEventListener('click', () => setMenuOpen(false)));

function closeMenuOutside(event) {
    if (menu.classList.contains('is-active') && !menu.contains(event.target) && !menuToggle.contains(event.target)) {
        setMenuOpen(false);
    }
}

document.addEventListener('click', closeMenuOutside);
document.addEventListener('focusin', closeMenuOutside);

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('is-active')) {
        setMenuOpen(false);
        menuToggle.focus();
    }
});

const mobileMenuQuery = window.matchMedia('(max-width: 767px)');
const closeMenuOnDesktop = event => {
    if (!event.matches) {
        setMenuOpen(false);
    }
};

if (mobileMenuQuery.addEventListener) {
    mobileMenuQuery.addEventListener('change', closeMenuOnDesktop);
} else {
    mobileMenuQuery.addListener(closeMenuOnDesktop);
}
