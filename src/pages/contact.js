const { hero } = require('../blocks');
const L = (id, t) => `<label for="${id}" class="eyebrow">${t}</label>`;
module.exports = {
  title: 'Engage With Us — Contact BCON',
  description: 'Investors, regional partners and aspirants: contact BCON in Surat, Gujarat about 3D-printed construction.',
  body: hero('Engage with us', 'There&#39;s a place for you in this transformation', "BCON is shaping the future of 3D printing in architecture. Whether you're an investor, a regional partner, or an aspiring innovator, we invite you to be a part of it.") + `
      <section class="bg-paper-alt band">
        <div class="wrap grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">${[
          ['01', 'Investors', 'BCON is driving innovation in 3D printing for architecture, opening new possibilities in efficiency, sustainability, and scalability. Partner with us to invest in the future of the built environment.'],
          ['02', 'Regional Partners', 'Expand the reach of 3D printing in construction across the country. We seek visionary partners who can help implement and scale our solutions in different regions, bringing sustainable and rapid construction to new markets.'],
          ['03', 'Aspirants', 'Student, researcher, or professional looking to explore the potential of 3D printing? BCON offers opportunities to learn, grow, and contribute to the future of building technology.'],
        ].map(([n, h, p]) => `
          <article class="pt-6 border-t border-ink flex flex-col gap-3">
            <span class="eyebrow">Path ${n}</span>
            <h2 class="font-display font-bold text-2xl">${h}</h2>
            <p class="copy-sm">${p}</p>
          </article>`).join('')}
        </div>
      </section>

      <section id="form" class="bg-paper py-12 md:py-28">
        <div class="wrap grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div class="lg:col-span-5 flex flex-col gap-8">
            <div class="flex flex-col gap-3">
              <span class="eyebrow">Let's connect</span>
              <h2 class="h2">Tell us what you want to build</h2>
              <p class="copy">Leave a message and our team will get back to you.</p>
            </div>
            <dl class="border-t border-hairline divide-y divide-hairline">
              <div class="py-5 grid grid-cols-4 gap-4"><dt class="eyebrow pt-1">Visit</dt><dd class="col-span-3 copy">5th Floor, Shagun Square,<br>Ajramar Chowk, Surat,<br>Gujarat, IN-395009</dd></div>
              <div class="py-5 grid grid-cols-4 gap-4"><dt class="eyebrow pt-1">Write</dt><dd class="col-span-3 copy"><a class="underline underline-offset-4 hover:text-ink" href="mailto:info@bcon.co.in">info@bcon.co.in</a></dd></div>
              <div class="py-5 grid grid-cols-4 gap-4"><dt class="eyebrow pt-1">Call</dt><dd class="col-span-3 copy"><a class="underline underline-offset-4 hover:text-ink" href="tel:+919723089900">+91 97230 89900</a></dd></div>
            </dl>
          </div>
          <form id="contact-form" class="lg:col-span-7 border border-hairline bg-paper-alt p-5 md:p-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div class="sm:col-span-2 flex flex-col gap-2">${L('f-name', 'Full name *')}<input id="f-name" name="name" type="text" autocomplete="name" required class="field"></div>
            <div class="flex flex-col gap-2">${L('f-email', 'Email *')}<input id="f-email" name="email" type="email" autocomplete="email" required class="field"></div>
            <div class="flex flex-col gap-2">${L('f-phone', 'Phone')}<input id="f-phone" name="phone" type="tel" autocomplete="tel" placeholder="+91" class="field"></div>
            <fieldset class="sm:col-span-2">
              <legend class="eyebrow mb-2">How would you like to engage? *</legend>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-px bg-hairline border border-hairline">${['Investor', 'Regional Partner', 'Aspirant', 'Home or project quote'].map((v) => `
                <label class="bg-paper px-4 py-3.5 flex items-center gap-3 font-body text-sm cursor-pointer"><input type="radio" name="engage" value="${v}" required class="border-ink-muted text-ink focus:ring-ink">${v}</label>`).join('')}
              </div>
            </fieldset>
            <div class="sm:col-span-2 flex flex-col gap-2">${L('f-msg', 'Message')}<textarea id="f-msg" name="message" rows="5" placeholder="Your site, your idea, or your ambition" class="field"></textarea></div>
            <label class="sm:col-span-2 flex items-start gap-3 copy-sm cursor-pointer"><input type="checkbox" name="updates" value="Yes" class="mt-1 border-ink-muted text-ink focus:ring-ink">Keep me updated on BCON's latest news and opportunities.</label>
            <div class="sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p id="form-status" role="status" class="font-mono text-xs text-ink-muted">Opens your email app, ready to send.</p>
              <button type="submit" class="btn">Send message</button>
            </div>
          </form>
        </div>
      </section>
`,
};
