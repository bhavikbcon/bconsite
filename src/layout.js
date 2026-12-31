const PATHS = `<path d="M54.5 27.5 V51.5 M54.5 27.5 H63.5 A6 6 0 0 1 63.5 39.5 H54.5 M54.5 39.5 H64.5 A6 6 0 0 1 64.5 51.5 H54.5"/><path d="M110 31 A12 12 0 1 0 110 48"/><circle cx="141.5" cy="39.5" r="12.5"/><path d="M173 51.5 V27.5 L194 51.5 V27.5"/>`;
const logo = (w, h) => `<svg width="${w}" height="${h}" viewBox="50 22 152 36" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS}</svg>`;

const NAV = [
  ['about.html', 'About'],
  ['tech.html', 'Technology'],
  ['projects.html', 'Projects'],
  ['origin.html', 'Origin'],
  ['faqs.html', 'FAQs'],
  ['contact.html', 'Contact'],
];
const links = (file, cls = '') => NAV.map(([href, label]) =>
  `<a href="${href}"${href === file ? ' aria-current="page"' : ''} class="${cls}">${label}</a>`).join('\n          ');

module.exports = ({ file, title, description, body }) => `<!DOCTYPE html>
<html lang="en-IN" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="https://bcon.co.in/assets/img/hero-printed-layers.jpg">
  <link rel="canonical" href="https://bcon.co.in/${file === 'index.html' ? '' : file.replace('.html', '')}">
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="css/style.css">
</head>
<body class="bg-paper text-ink font-body antialiased selection:bg-ink selection:text-paper">
  <a href="#top" class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-paper focus:p-4">Skip to content</a>
  <div class="min-h-screen flex flex-col">
    <header class="sticky top-0 z-40 bg-paper border-b border-hairline">
      <div class="wrap h-20 flex items-center justify-between gap-6">
        <a href="index.html" class="flex items-center gap-3" aria-label="BCON home">
          ${logo(108, 26)}
          <span class="hidden sm:inline lg:hidden xl:inline eyebrow">Building The Future</span>
          <span class="hidden min-[380px]:inline sm:hidden eyebrow" aria-hidden="true">2047</span>
        </a>
        <nav aria-label="Primary" class="nav hidden lg:flex items-center gap-7 xl:gap-8 eyebrow">
          ${links(file, 'hover:text-ink transition-colors')}
        </nav>
        <div class="flex items-center gap-2">
          <a href="contact.html#form" class="btn px-4 sm:px-5 lg:py-2.5">Engage</a>
          <button type="button" id="menu-toggle" aria-label="Menu" aria-controls="mobile-nav" aria-expanded="false" class="lg:hidden w-11 h-11 border border-hairline flex items-center justify-center text-ink">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          </button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label="Mobile" hidden class="nav lg:hidden bg-paper border-t border-hairline px-5 py-2 flex flex-col divide-y divide-hairline font-mono text-xs uppercase tracking-widest text-ink">
          ${links(file, 'py-3.5 block')}
      </nav>
    </header>

    <main id="top" class="flex-1">
${body}
    </main>

    <footer class="bg-paper border-t border-hairline">
      <div class="wrap py-12 grid grid-cols-2 lg:grid-cols-12 gap-10">
        <div class="col-span-2 lg:col-span-5 flex flex-col gap-4">
          ${logo(108, 26)}
          <p class="copy-sm max-w-xs">India's first architect-led 3D printing construction company.</p>
          <p class="eyebrow">Startup India · Made in India</p>
        </div>
        <div class="lg:col-span-2 flex flex-col gap-3">
          <h2 class="eyebrow">Explore</h2>
          <a class="copy-sm hover:text-ink" href="about.html">About</a>
          <a class="copy-sm hover:text-ink" href="tech.html">Technology</a>
          <a class="copy-sm hover:text-ink" href="projects.html">Projects</a>
          <a class="copy-sm hover:text-ink" href="origin.html">Origin Story</a>
        </div>
        <div class="lg:col-span-2 flex flex-col gap-3">
          <h2 class="eyebrow">Connect</h2>
          <a class="copy-sm hover:text-ink" href="faqs.html">FAQs</a>
          <a class="copy-sm hover:text-ink" href="contact.html">Engage With Us</a>
          <a class="copy-sm hover:text-ink" href="contact.html#form">Get a Quote</a>
        </div>
        <address class="col-span-2 lg:col-span-3 not-italic flex flex-col gap-3">
          <h2 class="eyebrow">Headquarters</h2>
          <p class="copy-sm">5th Floor, Shagun Square,<br>Ajramar Chowk, Surat,<br>Gujarat, IN-395009</p>
          <p class="copy-sm"><a class="hover:text-ink" href="mailto:info@bcon.co.in">info@bcon.co.in</a><br><a class="hover:text-ink" href="tel:+919723089900">+91 97230 89900</a></p>
        </address>
      </div>
      <div class="border-t border-hairline">
        <div class="wrap py-6 flex flex-col sm:flex-row justify-between gap-2 font-mono text-xs text-ink-muted uppercase">
          <span>© 2027 Bharatcon Innovation Pvt. Ltd. All rights reserved.</span>
          <span class="text-ink font-medium">Building The Future</span>
        </div>
      </div>
    </footer>
  </div>
  <script src="js/main.js"></script>
</body>
</html>
`;
