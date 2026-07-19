/* BCON — shared interactions */

// Mobile nav
const toggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
if (toggle) {
  toggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    toggle.textContent = navLinks.classList.contains("open") ? "CLOSE" : "MENU";
  });
}

// Mark active nav link
const here = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach((a) => {
  if (a.getAttribute("href") === here) a.classList.add("active");
});

// Reveal on scroll
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in-view");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.18 }
);
document.querySelectorAll(".reveal, .compare").forEach((el) => io.observe(el));

// Animated counters
const counterIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const to = parseFloat(el.dataset.count);
      const dur = 1800;
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(to * eased);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterIO.unobserve(el);
    });
  },
  { threshold: 0.6 }
);
document.querySelectorAll("[data-count]").forEach((el) => counterIO.observe(el));

// FAQ + team accordions
document.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    const ans = item.querySelector(".faq-a");
    const open = item.classList.toggle("open");
    ans.style.maxHeight = open ? ans.scrollHeight + "px" : "0";
  });
});
document.querySelectorAll(".team-card").forEach((card) => {
  card.addEventListener("click", () => card.classList.toggle("open"));
});

// Tech roadmap: S-curved flow line drawn between stations, fills on scroll
const roadmap = document.querySelector(".roadmap");
if (roadmap) {
  const svg = roadmap.querySelector(".spine-svg");
  const base = roadmap.querySelector(".spine-base");
  const prog = roadmap.querySelector(".spine-prog");
  const head = roadmap.querySelector(".spine-head");
  const stations = [...roadmap.querySelectorAll(".station")];
  let pathLen = 0;

  const buildPath = () => {
    const rmRect = roadmap.getBoundingClientRect();
    const nodes = stations
      .map((st) => st.querySelector(".station-node"))
      .filter(Boolean)
      .map((n) => {
        const r = n.getBoundingClientRect();
        return { x: r.left + r.width / 2 - rmRect.left, y: r.top + r.height / 2 - rmRect.top };
      });
    if (nodes.length < 2) return;
    // gentle sway that stays inside the center node gutter
    const swing = rmRect.width < 700 ? 20 : 52;
    let d = `M ${nodes[0].x} ${nodes[0].y}`;
    for (let i = 0; i < nodes.length - 1; i++) {
      const a = nodes[i], b = nodes[i + 1];
      const sx = (i % 2 === 0 ? -1 : 1) * swing;
      d += ` C ${a.x + sx} ${a.y + (b.y - a.y) * 0.4}, ${b.x + sx} ${b.y - (b.y - a.y) * 0.4}, ${b.x} ${b.y}`;
    }
    base.setAttribute("d", d);
    prog.setAttribute("d", d);
    pathLen = prog.getTotalLength();
    prog.style.strokeDasharray = pathLen;
    svg.setAttribute("viewBox", `0 0 ${rmRect.width} ${rmRect.height}`);
  };

  let ticking = false;
  const update = () => {
    ticking = false;
    if (!pathLen) return;
    const rect = roadmap.getBoundingClientRect();
    const anchor = window.innerHeight * 0.55;
    const progress = Math.min(Math.max((anchor - rect.top) / rect.height, 0), 1);
    prog.style.strokeDashoffset = pathLen * (1 - progress);
    const pt = prog.getPointAtLength(pathLen * progress);
    head.setAttribute("cx", pt.x);
    head.setAttribute("cy", pt.y);
    stations.forEach((st) => {
      const node = st.querySelector(".station-node");
      if (!node) return;
      st.classList.toggle("lit", node.getBoundingClientRect().top < anchor);
    });
  };
  const onScroll = () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  };
  const rebuild = () => { buildPath(); update(); };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", rebuild);
  window.addEventListener("load", rebuild);
  rebuild();
  setTimeout(rebuild, 600); // after fonts/reveals settle
}

// Contact form (demo handler)
const form = document.querySelector("#engage-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type=submit] span");
    btn.textContent = "MESSAGE RECEIVED ✓";
    setTimeout(() => (btn.textContent = "SEND MESSAGE"), 3500);
    form.reset();
  });
}
