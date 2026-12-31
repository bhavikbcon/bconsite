const toggle = document.getElementById('menu-toggle');
const nav = document.getElementById('mobile-nav');
toggle.addEventListener('click', () => {
  nav.hidden = !nav.hidden;
  toggle.setAttribute('aria-expanded', String(!nav.hidden));
});

// Static site with no form backend: hand the enquiry to the visitor's email app.
const LABELS = { name: 'Name', email: 'Email', phone: 'Phone', engage: 'Interest', updates: 'Send me updates' };
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const details = Object.keys(LABELS).filter((k) => data[k]).map((k) => `${LABELS[k]}: ${data[k]}`);
    const subject = encodeURIComponent(`Website enquiry from ${data.name}`);
    const body = encodeURIComponent([data.message, details.join('\r\n')].filter(Boolean).join('\r\n\r\n'));
    window.location.href = `mailto:info@bcon.co.in?subject=${subject}&body=${body}`;
    document.getElementById('form-status').textContent =
      'Your email app should open. Press send there to reach us, or write to info@bcon.co.in.';
  });
}
