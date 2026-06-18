const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-button');
const mobileLinks = document.querySelectorAll('.mobile-nav a');

if (menuButton) {
    menuButton.addEventListener('click', () => {
        header.classList.toggle('menu-open');
    });
}

mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
        header.classList.remove('menu-open');
    });
});

const notes = document.querySelectorAll('.map-note');

notes.forEach((note) => {
    note.addEventListener('touchstart', () => {
        notes.forEach((item) => item.classList.remove('note-active'));
        note.classList.add('note-active');
    }, { passive: true });
});


const heroMap = document.querySelector('.hero-map');
const heroContainer = document.querySelector('.hero-scroll');

function resizeHeroBlock() {
    if (!heroMap || !heroContainer) {
        return;
    }

    if (window.innerWidth <= 520) {
        heroMap.style.setProperty('--hero-scale', '1');
        return;
    }

    const designWidth = 2048;
    const containerWidth = heroContainer.clientWidth || window.innerWidth;
    const scale = Math.min(containerWidth / designWidth, 1);

    heroMap.style.setProperty('--hero-scale', scale.toFixed(4));
}

resizeHeroBlock();
window.addEventListener('resize', resizeHeroBlock);
