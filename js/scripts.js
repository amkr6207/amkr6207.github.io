/*!
* Start Bootstrap - Resume v7.0.6 (https://startbootstrap.com/theme/resume)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-resume/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', () => {
    const menu = document.querySelector('#navbarResponsive');
    const navigation = menu?.querySelector('.navbar-nav');
    const toggler = document.querySelector('#sideNav .navbar-toggler');
    const { ScrollSpy, Collapse } = window.bootstrap || {};
    if (!navigation || !ScrollSpy) return;

    const links = menu.querySelectorAll('.nav-link');
    window.addEventListener('activate.bs.scrollspy', () => {
        links.forEach(link => {
            if (link.classList.contains('active')) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    });

    new ScrollSpy(document.body, {
        target: navigation,
        // Track short sections independently as they reach the top of the page.
        rootMargin: '0px 0px -80%',
        threshold: [0],
    });

    if (!toggler || !Collapse) return;

    links.forEach(link => {
        link.addEventListener('click', () => {
            if (window.getComputedStyle(toggler).display !== 'none' && menu.classList.contains('show')) {
                Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
            }
        });
    });

    menu.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menu.classList.contains('show')) {
            Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
            toggler.focus();
        }
    });

});
