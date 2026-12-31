const nav = document.getElementById('navbar');
const toggle = document.getElementById('nav-toggle');

function setMenu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', e => { if (!nav.contains(e.target)) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Contact form: opens the visitor's email app with the message filled in
const form = document.getElementById('contact-form');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value.trim();
  const body = 'Name: ' + v('cf-name') + '\nEmail: ' + v('cf-email') + '\n\nMessage:\n' + v('cf-message');
  location.href = 'mailto:apexboundstudio975@gmail.com?subject=' +
    encodeURIComponent('Message from ' + v('cf-name')) + '&body=' + encodeURIComponent(body);
});
