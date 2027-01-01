const { hero, cta } = require('../blocks');
const ul = (...items) => `<ul class="list-disc pl-5 mt-2 flex flex-col gap-1">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const groups = [
  ['basics', 'The Basics', [
    ['What is a 3D-printed house?', 'A 3D-printed house is built using large robotic printers that layer low-carbon concrete to form the structure. Unlike traditional homes, this process is faster and generates up to 80% less material waste.'],
    ['How does 3D printing work in construction?', 'A robotic arm-controlled printer moves across the site, depositing concrete in layers to create walls. The structure is built without the need for bricks or manual bricklaying. After printing, doors, windows, electrical wiring, plumbing, and finishing touches are added manually.'],
    ['Is this technology new?', 'Globally, 3D printing in construction has been around for a few years. In India, BCON is among the pioneers bringing this innovation to the housing sector.'],
    ['Why should India adopt 3D-printed homes?', 'India faces rising construction costs, housing shortages, and environmental challenges. 3D-printed homes offer a faster and more sustainable alternative to conventional construction.'],
  ]],
  ['strength', 'Strength &amp; Safety', [
    ['Are 3D-printed homes strong and durable?', 'Yes. 3D-printed homes are built using high-performance concrete, making them as strong as, if not stronger than, traditional brick-and-mortar homes.'],
    ['Can a 3D-printed house withstand earthquakes and floods?', "BCON's homes are designed for:" + ul('<strong>Earthquake resistance:</strong> hybrid structures absorb shocks effectively.', '<strong>Flood resistance:</strong> the concrete mix is waterproof, preventing seepage and making homes suitable for Indian climates.')],
    ['Are these homes fireproof?', 'Concrete-based homes are naturally fire-resistant, making them safer than traditional wooden or prefabricated structures.'],
    ['How long do these homes last?', 'A 3D-printed home can last over 50 years, comparable to or longer than traditional brick houses.'],
  ]],
  ['cost', 'Cost &amp; Finance', [
    ['Are 3D-printed homes cheaper than regular homes?', 'Currently, costs are comparable or slightly higher than traditional construction, but as the technology scales, prices are expected to drop.'],
    ['What is the price of a 3D-printed house in India?', 'Two Indian benchmarks so far:' + ul("<strong>Tvasta's 600 sq ft house (2021):</strong> built at the IIT Madras campus in 21 days, costing ₹5.5 lakh (~20% cheaper than standard 2BHK construction).", "<strong>L&amp;T's 3D-printed post office (2023):</strong> a 1,021 sq ft structure completed in 43 days at a cost of ₹23 lakh.")],
    ['Will banks provide loans for 3D-printed houses?', 'As 3D-printed housing gains wider acceptance, financial institutions are expected to introduce loan options.'],
    ['Are government subsidies available for 3D-printed homes?', 'Currently, there are no exclusive subsidies, but the government is exploring 3D printing for affordable housing:' + ul('<strong>Pilot projects (2021):</strong> the Ministry of Housing &amp; Urban Affairs partnered with Tvasta to 3D print 100 houses as a test project.', '<strong>Startup support:</strong> Tvasta was incubated under a government program promoting innovative construction technologies.') + '<p class="mt-2">As the technology matures, structured financial support may become available.</p>'],
  ]],
  ['custom', 'Customization', [
    ['Can I customize my 3D-printed home?', 'Yes. Layouts, interiors, finishes, and even smart-home features can be tailored to your needs.'],
    ['Can BCON build multi-story houses?', 'Currently, we specialize in single-story homes but are developing multi-story 3D printing technology.'],
    ['What kind of interiors and finishes are available?', 'You can choose tiles, paints, fixtures, and smart-home options, just like a traditional home.'],
    ['Can solar panels and green technology be added?', 'Yes. Our homes support solar panels, rainwater harvesting, and energy-efficient systems.'],
  ]],
  ['sustainability', 'Sustainability', [
    ['What materials are used for 3D-printed houses?', 'We use a custom concrete mix that is durable, sustainable, and optimized for 3D printing.'],
    ['How does 3D printing reduce construction waste?', 'By using only the required materials, 3D printing reduces construction waste by up to 80% compared to traditional methods.'],
    ['Does 3D-printed construction reduce pollution?', 'Yes. With no dust, minimal waste, and fewer material transport needs, the carbon footprint is significantly lower than conventional building methods.'],
  ]],
  ['start', 'Getting Started', [
    ['What is the process of getting a BCON home?', '<ol class="list-decimal pl-5 flex flex-col gap-1"><li>Contact BCON via our website.</li><li>Check location feasibility for 3D-printed construction.</li><li>Discuss customization and finalize a design.</li><li>Start construction. Typical build time is 3–4 months, including the foundation.</li></ol>'],
    ['Can BCON build homes in rural areas?', 'Yes. Our mobile printing technology allows us to construct homes in villages, remote locations, and urban cities alike.'],
    ['Do 3D-printed houses require special government approvals?', "Currently, approvals are granted on a case-by-case basis due to the newness of 3D printing in India. Successful pilot projects, such as L&amp;T's 3D-printed post office in Bengaluru, indicate growing government support. As the regulatory framework evolves, approvals for 3D-printed homes are expected to become more streamlined."],
    ['Will 3D printing replace traditional construction?', 'Not completely, but it will be a game-changer for fast, affordable, and sustainable housing, helping India achieve its 2047 Sustainable Infrastructure Goals.'],
  ]],
];
const rows = [['Build time', '6–12 months', '3–4 months, incl. foundation'], ['Cost', 'Standard', 'Comparable or slightly higher'], ['Labour', 'High workforce', '75% less'], ['Material waste', 'High', 'Up to 80% less'], ['Durability', 'Standard', '50+ year design life'], ['Customization', 'Limited', 'Unlimited']];
module.exports = {
  title: 'FAQs — 3D-Printed Homes in India | BCON',
  description: 'Answers on the strength, safety, cost, approvals and customization of 3D-printed homes in India, from BCON.',
  body: hero('Frequently asked questions', 'Everything you want to know about printed homes', 'From strength and safety to cost, customization, and how to get one of your own.') + `
      <section class="bg-paper-alt band">
        <div class="wrap grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <nav aria-label="FAQ topics" class="lg:col-span-4 lg:sticky lg:top-28 border-t border-hairline divide-y divide-hairline font-mono text-xs uppercase tracking-widest">${groups.map(([id, t], i) => `
            <a href="#${id}" class="block py-3.5 text-ink-muted hover:text-ink transition-colors">0${i + 1} // ${t}</a>`).join('')}
          </nav>
          <div class="lg:col-span-8 flex flex-col gap-12 md:gap-16">${groups.map(([id, t, qs], i) => `
            <div id="${id}" class="scroll-mt-28 flex flex-col gap-5">
              <h2 class="font-display font-bold text-2xl md:text-3xl tracking-tight">${t}</h2>
              <div class="border-y border-hairline divide-y divide-hairline">${qs.map(([q, a], j) => `
                <details class="faq"${i + j === 0 ? ' open' : ''}>
                  <summary>${q}</summary>
                  <div class="pb-5 pr-10 copy-sm md:text-base">${a}</div>
                </details>`).join('')}
              </div>
            </div>`).join('')}
          </div>
        </div>
      </section>

      <section class="bg-paper py-12 md:py-28">
        <div class="wrap flex flex-col gap-8 md:gap-12">
          <div class="flex flex-col gap-3">
            <span class="eyebrow">At a glance</span>
            <h2 class="h2">Traditional vs 3D-printed</h2>
          </div>
          <table class="w-full text-left border-t border-ink table-fixed">
            <thead class="font-mono text-xs uppercase tracking-wider text-ink-muted">
              <tr class="border-b border-hairline"><th scope="col" class="py-4 pr-3 font-normal">Feature</th><th scope="col" class="py-4 pr-3 font-normal">Traditional</th><th scope="col" class="py-4 font-normal text-ink">BCON 3D</th></tr>
            </thead>
            <tbody class="font-body text-sm md:text-base">${rows.map(([f, a, b]) => `
              <tr class="border-b border-hairline align-top"><th scope="row" class="py-4 pr-3 font-display font-semibold break-words">${f}</th><td class="py-4 pr-3 text-ink-muted">${a}</td><td class="py-4">${b}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>
` + cta('Still curious?', 'Ask us anything', 'Our team is happy to walk you through feasibility, design, and costs for your site.', 'contact.html#form', 'Get in touch'),
};
