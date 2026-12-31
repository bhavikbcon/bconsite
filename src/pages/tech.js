const { hero, cta, cards } = require('../blocks');
// Monoline schematic drawings, matching the wordmark's rounded strokes.
const draw = (label, inner) => `<svg class="drawing" viewBox="0 0 480 300" role="img" aria-label="${label}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const layers = (x1, x2, y, n, gap) => Array.from({ length: n }, (_, i) => `<path d="M${x1} ${y - i * gap}H${x2}"/>`).join('');
const modules = [
  ['jwala', '01 // Software', 'JWALA', 'ज्वाला', 'fire', 'The digital brain',
    "Jwala translates BIM (Building Information Modeling) and CAD (Computer-Aided Design) files into precise printing instructions. It continuously monitors printing conditions, making real-time adjustments to maintain accuracy and consistency, and facilitates complex, customized designs.",
    "Jwala's instructions are the foundation of the entire process, relaying every step the technology must take while performing a given task.",
    draw('Schematic: a building model converted into a printing toolpath',
      '<path d="M60 200V120l60-40 60 40v80zM60 120l60 36 60-36M120 156v84M60 200l60 40 60-40"/><path d="M212 160h48m-14-14 14 14-14 14"/><g stroke-width="2"><path d="M300 90h110q12 0 12 12t-12 12H312q-12 0-12 12t12 12h98q12 0 12 12t-12 12H312q-12 0-12 12t12 12h98q12 0 12 12t-12 12H300"/></g><circle cx="300" cy="90" r="6" fill="currentColor"/><circle cx="300" cy="210" r="6"/>')],
  ['vayu', '02 // Pumping', 'VAYU', 'वायु', 'air', 'The material flow',
    'Vayu delivers a controlled and continuous supply of Bhumi to Vyom, ensuring uninterrupted printing. It regulates flow and pressure, automatically adjusting to environmental conditions and project requirements, which reduces material waste and enhances construction speed.',
    'Vayu also stores Bhumi and keeps conditions perfect for Vyom to operate in any weather: a smooth, self-contained operating ecosystem.',
    draw('Schematic: a storage silo and pump feeding a hose to the print head',
      '<path d="M70 60h90v90l-30 40h-30l-30-40zM70 100h90M115 190v30"/><circle cx="150" cy="226" r="28"/><path d="M150 226l14-14M115 220h8M178 226h50c50 0 30-140 90-140h60v44"/><path d="M364 130h28l-8 24h-12z"/><path d="M378 170v8M378 192v8M378 214v8"/><path d="M60 254h360"/><g stroke-width="2"><path d="M246 190l10-10 10 10M284 108l12-6-2 14"/></g>')],
  ['bhumi', '03 // Material', 'BHUMI', 'भूमि', 'earth', 'The material',
    "Bhumi is BCON's proprietary 3D printing material: a low-carbon, concrete-based mixture engineered for durability, quick setting, and optimal printability. Its formulation adjusts to different climates and incorporates locally available materials, minimizing waste.",
    "Bhumi travels from Vayu to Vyom through pumping systems designed around the material's unique properties.",
    draw('Schematic: a section through stacked concrete layers with aggregate',
      Array.from({ length: 6 }, (_, i) => `<rect x="${100 + (i % 2) * 6}" y="${60 + i * 31}" width="250" height="31" rx="15.5"/>`).join('') +
      '<g fill="currentColor" stroke="none">' + [[130, 76], [178, 72], [236, 80], [300, 75], [152, 107], [210, 104], [276, 110], [330, 106], [128, 139], [190, 136], [252, 141], [312, 137], [160, 169], [226, 172], [290, 167], [134, 199], [204, 202], [262, 198], [322, 203], [172, 232], [240, 229], [304, 234]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${2 + (i % 3)}"/>`).join('') + '</g><g stroke-width="2"><path d="M384 60v186M378 60h12M378 246h12"/></g>')],
  ['vyom', '04 // Hardware', 'VYOM', 'व्योम', 'sky', 'The printer',
    "Vyom is BCON's advanced mobile 3D printer, designed to operate on-site and off-site with minimal setup. Its compact, transportable design allows easy relocation between sites, and it prints intricate geometries and curved structures without traditional formwork, at high speed and with precise layer deposition.",
    'Vyom is a mobile vessel: the entire executing ecosystem travels with it to every allocated site.',
    draw('Schematic: a robotic arm printing a wall layer by layer',
      '<path d="M70 250h50v-30H70zM95 220v-40"/><circle cx="95" cy="168" r="12"/><path d="M101 157 172 72"/><circle cx="180" cy="63" r="12"/><path d="M192 65l116 27"/><circle cx="319" cy="95" r="10"/><path d="M319 105v22M308 127h22l-6 20h-10z"/><path d="M40 250h400"/>' + layers(210, 400, 238, 6, 15) + '<path d="M210 148h109" />')],
];
module.exports = {
  title: 'Technology — Inside BCON’s 3D Printing System',
  description: 'Jwala, Vayu, Bhumi and Vyom: the software, pumping, material and printer behind BCON’s 3D concrete printing system.',
  body: hero('System overview', 'Inside BCON&#39;s 3D printing system', 'Four essential components, each designed to optimize construction efficiency, flexibility, and durability. Together, they enable precise, sustainable, and future-ready construction.') + `
      <nav aria-label="System components" class="bg-paper border-b border-hairline">
        <div class="wrap grid grid-cols-2 md:grid-cols-4 gap-x-6 font-mono text-xs uppercase tracking-widest">${modules.map(([id, n, name]) => `
          <a href="#${id}" class="py-5 text-ink-muted hover:text-ink transition-colors">${n.slice(0, 2)} // <span class="text-ink">${name}</span></a>`).join('')}
        </div>
      </nav>
${modules.map(([id, n, name, deva, meaning, role, p1, p2, svg], i) => `
      <section id="${id}" class="${i % 2 ? 'bg-paper' : 'bg-paper-alt'} py-12 md:py-24 border-b border-hairline">
        <div class="wrap grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div class="lg:col-span-6 flex flex-col gap-5">
            <span class="eyebrow">${n}</span>
            <div class="flex flex-wrap items-baseline gap-x-5 gap-y-1">
              <h2 class="h2">${name}</h2>
              <span class="font-body text-lg text-ink-muted"><span lang="sa">${deva}</span> · ${meaning}</span>
            </div>
            <p class="font-display font-semibold text-xl leading-snug">${role}</p>
            <p class="copy">${p1}</p>
            <p class="copy">${p2}</p>
          </div>
          <div class="lg:col-span-6">${svg}</div>
        </div>
      </section>`).join('\n')}

      <section class="bg-ink text-paper py-12 md:py-28">
        <div class="wrap flex flex-col gap-10 md:gap-16">
          <div class="flex flex-col gap-4 max-w-3xl">
            <span class="font-mono text-xs uppercase tracking-widest text-paper/70">The result</span>
            <h2 class="h2">A home, printed in months, not years</h2>
          </div>
          <dl class="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-8 border-t border-hairline-dark">${[['3–4 mo', 'Build time, incl. foundation'], ['75%', 'Less labour'], ['Up to 80%', 'Less material waste'], ['50+ yrs', 'Design life']].map(([v, l]) => `
            <div class="flex flex-col-reverse justify-end gap-2">
              <dt class="font-mono text-xs uppercase tracking-widest text-paper/70 leading-relaxed">${l}</dt>
              <dd class="font-display font-bold text-3xl md:text-5xl tracking-tight">${v}</dd>
            </div>`).join('')}
          </dl>
        </div>
      </section>

      <section class="bg-paper-alt py-12 md:py-28">
        <div class="wrap flex flex-col gap-10 md:gap-14">
          <div class="flex flex-col gap-3">
            <span class="eyebrow">Future innovations</span>
            <h2 class="h2">What we are developing next</h2>
          </div>
          ${cards([
            ['R&amp;D 01', 'Multi-Story Printing', 'Upgrading Vyom to construct taller and more complex buildings.'],
            ['R&amp;D 02', 'Advanced Materials', 'New Bhumi formulations for enhanced strength, insulation, and sustainability.'],
            ['R&amp;D 03', 'AI-Driven Optimization', "Expanding Jwala's AI for automated quality control and real-time adjustments."],
            ['R&amp;D 04', 'Faster Printing Speeds', "Enhancing Vayu's pumping system to boost efficiency across every pour."],
            ['R&amp;D 05', 'Scalability', "Designing Vyom's components for flexible project scale, from single homes to whole communities."],
            ['R&amp;D 06', 'Eco-Friendly Solutions', 'Incorporating recycled and sustainable materials to reduce environmental impact.'],
          ])}
        </div>
      </section>
` + cta('Next', 'Four elements, ready to build for you', 'Explore Project Sambhav, our first mission to bring 3D-printed housing to India.', 'projects.html', 'View projects'),
};
