const { hero, cta, cards } = require('../blocks');
module.exports = {
  title: 'Projects — Project Sambhav and BCON Centre',
  description: 'Project Sambhav is BCON’s flagship 3D-printed housing initiative for India. Also: BCON Centre, a planned R&amp;D hub in Surat.',
  body: hero('Our projects', 'Laying the foundation for how communities are built', 'We are redefining how India builds. From housing to future infrastructure and urban development, we are laying the foundation for scalable, technology-driven architecture.') + `
      <section class="bg-paper-alt band">
        <div class="wrap flex flex-col gap-10 md:gap-14">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div class="lg:col-span-7 flex flex-col gap-3">
              <span class="eyebrow">Flagship initiative</span>
              <h2 class="h2">Project Sambhav</h2>
            </div>
            <p class="lg:col-span-5 copy">BCON's first step towards revolutionizing housing in India with 3D-printed construction: homes built faster, more sustainably, and with adaptive design that responds to the environment.</p>
          </div>
          <figure class="border border-hairline bg-paper">
            <img src="assets/img/sambhav-concept.jpg" width="1255" height="630" alt="Concept visualisation of a robotic arm 3D printing a curved concrete home" class="w-full h-56 md:h-[520px] object-cover">
            <figcaption class="border-t border-hairline px-4 py-2 eyebrow">Concept visualisation</figcaption>
          </figure>
          ${cards([
            ['S.01', 'A First-of-Its-Kind Mission', 'Laying the groundwork for contextual, 3D-printed housing in India.'],
            ['S.02', 'Faster, Leaner Construction', 'Reduces build time by half and material waste by up to 80%.'],
            ['S.03', 'Sustainable Materials', 'Uses eco-friendly materials and minimizes construction waste.'],
            ['S.04', 'Performance-Driven Design', 'Structures are optimized for climate, ensuring natural cooling and energy efficiency.'],
            ['S.05', 'Versatile Applications', 'Supports urban expansion, luxurious dwellings, affordable housing, and government initiatives like PMAY-G.'],
            ['S.06', 'Hybrid Construction', 'Merges 3D printing precision with traditional methods for durability and resilience.'],
          ])}
        </div>
      </section>

      <section class="bg-paper band">
        <div class="wrap grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div class="lg:col-span-4 flex flex-col gap-3">
            <span class="eyebrow">Design studies</span>
            <h2 class="h2">Sambhav concepts</h2>
          </div>
          <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">${[['render-1', '01', 'Organic Shell'], ['render-2', '02', 'Climate-Adaptive Dwelling']].map(([f, n, t]) => `
            <figure class="border border-hairline">
              <div class="p-8 flex justify-center"><img src="assets/img/${f}.png" width="340" height="340" loading="lazy" alt="Illustration for concept ${n}, ${t}" class="w-full max-w-[260px] h-auto grayscale"></div>
              <figcaption class="border-t border-hairline px-4 py-3 eyebrow">Concept ${n} // <span class="text-ink">${t}</span></figcaption>
            </figure>`).join('')}
          </div>
        </div>
      </section>

      <section class="bg-paper-alt band">
        <div class="wrap grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div class="lg:col-span-4 flex flex-col gap-3">
            <span class="eyebrow">Research &amp; development hub</span>
            <h2 class="h2">BCON Centre</h2>
          </div>
          <div class="lg:col-span-8 flex flex-col gap-6">
            <p class="font-display font-semibold text-xl md:text-2xl leading-snug text-pretty">A dedicated research and development hub to push the boundaries of 3D printing in construction, foster innovation, and set new industry standards.</p>
            <p class="pt-6 border-t border-hairline font-mono text-xs uppercase tracking-wider">Status: in planning · Surat, Gujarat</p>
          </div>
        </div>
      </section>
` + cta('Join us', 'Let’s build something together', 'Collaborate, invest, or explore Project Sambhav. Our 3D-printed homes are designed to suit local climates, terrains, and architectural preferences, ensuring longevity, functionality, and a true sense of belonging.', 'contact.html', 'Connect with us'),
};
