const { hero, cta } = require('../blocks');
const team = [
  ['bhavik', 'Bhavik Patel', 'Founding Partner', "Bhavik Vyomeshchandra Patel is an accomplished architect and urban planner with over a decade of experience in residential, commercial, and government projects. As the founding partner of Bhavik Architects LLP and Bhavik Interiors Pvt. Ltd., he has led large-scale developments, blending design innovation with strategic planning. Previously, he played a key role in tourism development projects at the Statue of Unity, overseeing multiple high-impact initiatives. His expertise spans urban planning, sustainable design, and digital fabrication, positioning him at the forefront of modernizing India's construction landscape through technology-driven solutions."],
  ['nandish', 'Nandish Vin', 'CFO — Chief Financial Officer', 'A seasoned Chartered Accountant, Insolvency Professional, and Certified Mediator with over 17 years of expertise in dispute resolution, debt management, and legal consultancy. His experience spans corporate insolvency resolution, liquidation, and mediation under the Insolvency and Bankruptcy Code. A trusted advisor, he specializes in managing financial crises, navigating legal disputes, and ensuring regulatory compliance — and mentors startups from inception to growth with a strategic, results-driven approach.'],
  ['samruddhi', 'Samruddhi Chaphale', 'CCO — Chief Collaboration Officer', "An architect, educator, and advocate for socially impactful design with a decade of experience. Founder and principal architect of Sam's Drafting Board, a Nagpur-based practice spanning architecture, interiors, and master planning. She leads SDB Design Workshops mentoring students, and established Levellers Foundation, a non-profit making architecture more accessible in the development sector. The first woman President of NASA India, her journey has been featured in Femina and ELLE Décor. Beyond architecture, she is a speed skater who represented India at the 2007 Roller Skating World Championships, an artist, and a storyteller."],
  ['yang', 'Yang Xiao', 'Building Design &amp; Performance Partner', "A registered architect and advanced architectural designer with over a decade of experience in large-scale mixed-use, commercial, and public projects across China and Australia. As BIM Manager and project leader at Aedas, he played a pivotal role in transitioning the firm's workflow from AutoCAD to Revit-based BIM. His expertise in parametric facade design, digital fabrication, and 3D printing led him to a Master in Advanced Architecture and a Postgraduate in 3D Printing Architecture at the Institute for Advanced Architecture of Catalonia (IAAC), Barcelona."],
  ['swetha', 'Swetha Manivannan', 'COO — Chief Operating Officer', 'A designer, writer, and social innovator who thrives at the intersection of creativity and impact. A graduate of the Oxford School of Architecture, she has shaped community-driven projects, secured major grants, and helped scale non-profits. At Anthill Creations, she played a key role in making play accessible to marginalized children, pitching projects that won international recognition and funding. A passionate poet and artist, she performs spoken word, publishes poetry, and crafts her own paints from natural pigments.'],
  ['abhishek', 'Abhishek Joshi', 'Engineering Design Partner', 'A mechanical consultant known for pioneering sustainable and high-performance engineering solutions. He played a key role in enhancing satellite communications and naval systems, and revolutionized fluid dynamics with his contributions to the Survismeter — impacting energy storage, medical research, and education. At HUL, his process engineering reduced industrial errors; at Krishna Ishizaki Automobiles, he advanced zero-waste, emission-cutting manufacturing. He also developed scalable methods for preserving large-scale murals using modern fabrication.'],
];
module.exports = {
  title: 'About BCON — Architects Building With 3D Printing',
  description: 'Founded by architects, BCON combines design expertise with 3D concrete printing to build resilient infrastructure for India. Meet the team.',
  body: hero('Who we are', 'Founded by architects. Built on performance.', 'BCON is transforming how India builds, combining architectural expertise with 3D printing to create faster, leaner, and more resilient infrastructure.') + `
      <section class="bg-paper-alt band">
        <div class="wrap grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div class="lg:col-span-4 flex flex-col gap-3">
            <span class="eyebrow">01 // Practice</span>
            <h2 class="h2">Design-first DNA</h2>
          </div>
          <div class="lg:col-span-8 flex flex-col gap-6">
            <p class="font-display font-semibold text-xl md:text-2xl leading-snug text-pretty">With contributions at iconic projects like the Statue of Unity, our team brings a design-first philosophy to the next frontier of construction.</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              <p class="copy">Founded by architects, Bharatcon Innovation Pvt. Ltd. has extensive experience in large-scale master planning and design innovation. We approach construction as a tool that balances efficiency, sustainability, and aesthetics.</p>
              <p class="copy">Our focus is building performance. By leveraging advanced design techniques, we create more efficient structures that push the boundaries of innovation.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-paper band">
        <div class="wrap grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div class="lg:col-span-4 flex flex-col gap-3">
            <span class="eyebrow">02 // Commitment</span>
            <h2 class="h2">UN SDG 11</h2>
          </div>
          <div class="lg:col-span-8 flex flex-col gap-6">
            <p class="font-display font-semibold text-xl md:text-2xl leading-snug text-pretty">Sustainable cities and communities by 2030.</p>
            <p class="copy max-w-2xl">BCON aligns with the United Nations' Sustainable Development Goal 11, championing resilient infrastructure and future-ready urban solutions for India's unique needs.</p>
            <div class="flex flex-wrap gap-x-8 gap-y-3 pt-6 border-t border-hairline font-mono text-xs uppercase tracking-wider">
              <span>SDG 11 · 2030</span><span>India 2047</span><span>Statue of Unity alumni</span>
            </div>
          </div>
        </div>
      </section>

      <section id="team" class="bg-paper-alt band">
        <div class="wrap flex flex-col gap-10 md:gap-14">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div class="lg:col-span-7 flex flex-col gap-3">
              <span class="eyebrow">03 // Leadership</span>
              <h2 class="h2">The Team Driving Innovation</h2>
            </div>
            <p class="lg:col-span-5 copy">Architects, designers, financial experts, and innovators, working together from strategic planning to technological advancement.</p>
          </div>
          <div class="border-t border-hairline divide-y divide-hairline">${team.map(([img, name, role, bio]) => `
            <article class="py-8 md:py-10 grid grid-cols-12 gap-x-5 md:gap-x-8 gap-y-5">
              <img src="assets/img/team-${img}.jpg" alt="Portrait of ${name}" loading="lazy" class="col-span-4 md:col-span-2 w-full aspect-[4/5] object-cover object-top border border-hairline">
              <div class="col-span-8 md:col-span-4 flex flex-col gap-2">
                <h3 class="font-display font-bold text-xl md:text-2xl">${name}</h3>
                <span class="font-mono text-xs uppercase text-ink-muted leading-relaxed">${role}</span>
              </div>
              <p class="col-span-12 md:col-span-6 copy-sm">${bio}</p>
            </article>`).join('')}
          </div>
        </div>
      </section>
` + cta('Where it all began', 'Read the origin story', 'From affordable-housing research at NIT Surat to the Statue of Unity: how BCON came to be.', 'origin.html', 'The origin story'),
};
