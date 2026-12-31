// Shared page sections.
exports.hero = (eyebrow, title, intro) => `
      <section class="bg-paper py-12 md:py-28 border-b border-hairline">
        <div class="wrap grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div class="lg:col-span-8 flex flex-col gap-6">
            <span class="eyebrow">${eyebrow}</span>
            <h1 class="font-display font-bold text-3xl sm:text-5xl md:text-6xl tracking-tight leading-none text-balance">${title}</h1>
          </div>
          <p class="lg:col-span-4 copy">${intro}</p>
        </div>
      </section>`;

exports.cta = (eyebrow, title, text, href, label) => `
      <section class="bg-ink text-paper py-12 md:py-28">
        <div class="wrap grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div class="lg:col-span-8 flex flex-col gap-4">
            <span class="font-mono text-xs uppercase tracking-widest text-paper/70">${eyebrow}</span>
            <h2 class="h2">${title}</h2>
            <p class="font-body text-base text-paper/80 leading-relaxed max-w-2xl text-pretty">${text}</p>
          </div>
          <div class="lg:col-span-4 lg:text-right"><a href="${href}" class="btn-invert">${label}</a></div>
        </div>
      </section>`;

exports.cards = (items) => `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-hairline border border-hairline">${items.map(([n, h, p]) => `
            <article class="bg-paper p-6 md:p-8 flex flex-col gap-3">
              <span class="eyebrow">${n}</span>
              <h3 class="h3">${h}</h3>
              <p class="copy-sm">${p}</p>
            </article>`).join('')}
          </div>`;
