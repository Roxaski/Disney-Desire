const mobileNav = document.querySelector('nav');
const logo = document.querySelector('.logo');
const mobileLogo = document.querySelector('mobile-logo');
const menu = document.querySelector('.hamburger-menu');
const main = document.querySelector('main');
const windowResize = window.matchMedia('(max-width: 1135px)');

// checks if the window resizes to stop inert from blocking clicks on the page
windowResize.addEventListener('change', () => {
    if(mobileNav.classList.contains('menu-open') && !windowResize.matches) {
        toggleHamburgerMenu();
    };
});

menu.addEventListener('click', toggleHamburgerMenu);

// toggles the hamburger menu, along with disabling scroll when menu is open
function toggleHamburgerMenu() {
    mobileNav.classList.toggle('menu-open');
    document.body.classList.toggle('no-scroll');

    // the variable gets updated after it's toggled
    const menuOpen = mobileNav.classList.contains('menu-open');

    // prevents these elements from being focused, clicked, or read by screen readers
    main.inert = menuOpen;
    logo.inert = menuOpen;

        
    if(mobileLogo) {
        mobileLogo.inert = menuOpen;
    };

    /*
        adds or removes the event listener depending on whether the hamburger is open or not,
        and sets the aria-expanded accordingly for screen reader users
    */

    if (menuOpen) {
        document.addEventListener('keydown', escapeKeyPress);
        menu.setAttribute('aria-expanded', 'true');
    } else {
        document.removeEventListener('keydown', escapeKeyPress);
        menu.setAttribute('aria-expanded', 'false');
    };
};

// listens for escape key while the hamburger menu is open
function escapeKeyPress(e) {
    if (e.key === 'Escape') {
        toggleHamburgerMenu();
    };
};