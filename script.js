// Mobile navigation.
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('mobile-nav');

function closeNav() {
    nav.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
}

toggle.addEventListener('click', () => {
    if (!nav.hidden) {
        closeNav();
        return;
    }

    nav.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close navigation');
});

// Delegated so the links can change without touching this.
nav.addEventListener('click', event => {
    if (event.target.tagName === 'A') closeNav();
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !nav.hidden) closeNav();
});

// Contact form.
//
// There's no backend here. To make it live, uncomment the block below, point
// it at a Formspree ID or a Worker URL, and remove the .form-note line in
// index.html. Validation is left to the browser.
const form = document.getElementById('contact-form');
const response = document.getElementById('form-response');

form.addEventListener('submit', event => {
    event.preventDefault();

    // fetch('https://formspree.io/f/YOUR_ID', {
    //     method: 'POST',
    //     headers: { Accept: 'application/json' },
    //     body: new FormData(form)
    // }).then(res => {
    //     response.textContent = res.ok
    //         ? 'Thanks. I will get back to you.'
    //         : 'That did not go through. Try again in a moment?';
    //     if (res.ok) form.reset();
    // });
    // return;

    response.textContent = 'Nothing sent. This copy of the form has no backend.';
    form.reset();
});
