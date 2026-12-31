const { hero, cta } = require('../blocks');
const P = (t) => `<p class="font-body text-base md:text-lg text-ink-muted leading-relaxed text-pretty">${t}</p>`;
const Q = (t) => `<blockquote class="my-4 md:my-8 pl-6 md:pl-8 border-l border-ink font-display font-semibold text-2xl md:text-3xl leading-snug text-pretty">&ldquo;${t}&rdquo;</blockquote>`;
module.exports = {
  title: 'The Origin Story — BCON',
  description: 'A letter from founder Ar. Bhavik Patel on why BCON was created and where construction in India goes next.',
  body: hero('A letter from the founder', 'The Origin Story', 'By Ar. Bhavik Patel, Founding Partner') + `
      <section class="bg-paper-alt band">
        <div class="wrap grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <figure class="lg:col-span-4 lg:sticky lg:top-28 border border-hairline bg-paper">
            <img src="assets/img/team-bhavik.jpg" width="1051" height="1100" alt="Portrait of Ar. Bhavik Patel" class="w-full h-auto">
            <figcaption class="border-t border-hairline px-4 py-3 eyebrow"><span class="text-ink">Ar. Bhavik Patel</span><br>Founding Partner</figcaption>
          </figure>
          <div class="lg:col-span-8 max-w-3xl flex flex-col gap-6">
            ${P("Construction is one of the world's oldest industries, yet it remains one of the least automated. Labor shortages, rising material costs, and inefficient processes continue to slow progress. While sectors like manufacturing and healthcare have embraced digital transformation, construction is still playing catch up. This gap is exactly why BCON was created.")}
            ${P('My journey began with research on affordable housing at NIT Surat, followed by work on large-scale projects like the Statue of Unity. The deeper I got into the industry, the clearer it became:')}
            ${Q("We weren't just dealing with inefficiencies — we were working with outdated systems that no longer met modern demands.")}
            ${P("When the COVID-19 pandemic forced the world to pause, I saw an opportunity to rethink how we build. BCON is not just about 3D printing. It's about integrating automation, digital workflows, and sustainable materials into construction. Our goal is simple: performance-based building designs — faster, more cost-effective, and environmentally responsible.")}
            ${P("But technology alone isn't the answer. Construction is labor intensive, and fewer young workers are entering the field. We focus on upskilling, ensuring that traditional labourers transition into specialised, tech-driven roles rather than being replaced by machines.")}
            ${P('Globally, construction is at a turning point. The U.S., UAE, and China have already successfully built large-scale 3D-printed structures, proving its potential. Yet in India, adoption is still slow, held back by regulatory hurdles and skepticism.')}
            ${Q('We have the talent, the demand, and the need — now, we need the vision to push forward.')}
            ${P("The future is clear: 3D printing will go from experimental to essential. We'll see entire housing developments and infrastructure projects completed in half the time, with up to 80% less material waste. Customisation will no longer be expensive, but standard. And most importantly — construction jobs won't disappear, they'll evolve.")}
            ${P("At BCON, we are not waiting for change. We are leading it. By combining architectural expertise with cutting-edge technology, we're proving that smart, sustainable, and scalable construction is not just possible — it's necessary. The way we build is about to be transformed, and this is just the beginning.")}
            <div class="pt-8 mt-4 border-t border-hairline flex flex-wrap items-end justify-between gap-6">
              <div class="flex flex-col gap-1">
                <span class="text-2xl" lang="hi">भविक पटेल</span>
                <span class="eyebrow">Founding Partner, BCON</span>
              </div>
              <a href="about.html#team" class="link">Meet the full team</a>
            </div>
          </div>
        </div>
      </section>
` + cta('Be part of it', 'The beginning is still being written', 'Investor, partner, or aspirant: there is a place for you in this story.', 'contact.html', 'Engage with BCON'),
};
