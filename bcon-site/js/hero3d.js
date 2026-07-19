/* BCON hero — real-time 3D construction print (Three.js) */
import * as THREE from "three";

const mount = document.getElementById("hero3d");
if (mount) init(mount);

function init(mount) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const counterEl = document.getElementById("layer-counter");

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch (e) {
    return; // no WebGL — leave the HUD-only stage
  }
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  mount.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);

  /* ---------- lighting ---------- */
  scene.add(new THREE.AmbientLight(0xbfb8aa, 0.85));
  const key = new THREE.DirectionalLight(0xfff0dc, 1.45);
  key.position.set(5.5, 8.5, 4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = key.shadow.camera.bottom = -5;
  key.shadow.camera.right = key.shadow.camera.top = 5;
  key.shadow.bias = -0.0004;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9aa3b6, 0.4);
  rim.position.set(-6, 4, -5);
  scene.add(rim);

  /* ---------- ground ---------- */
  const pad = new THREE.Mesh(
    new THREE.CylinderGeometry(2.65, 2.75, 0.1, 64),
    new THREE.MeshStandardMaterial({ color: 0xd2cab8, roughness: 0.95 })
  );
  pad.position.y = -0.05;
  pad.receiveShadow = true;
  scene.add(pad);

  const shadowCatcher = new THREE.Mesh(
    new THREE.CircleGeometry(7, 48),
    new THREE.ShadowMaterial({ opacity: 0.24 })
  );
  shadowCatcher.rotation.x = -Math.PI / 2;
  shadowCatcher.position.y = 0.001;
  shadowCatcher.receiveShadow = true;
  scene.add(shadowCatcher);

  const grid = new THREE.GridHelper(13, 26, 0xa89f8b, 0xc6bda9);
  grid.position.y = -0.002;
  grid.material.transparent = true;
  grid.material.opacity = 0.6;
  scene.add(grid);

  /* ---------- footprint (squircle plan) ---------- */
  const A = 1.62, B = 1.18, N = 3; // organic rounded plan
  const planPoint = (t) => {
    const th = t * Math.PI * 2;
    const c = Math.cos(th), s = Math.sin(th);
    return new THREE.Vector2(
      A * Math.sign(c) * Math.pow(Math.abs(c), 2 / N),
      B * Math.sign(s) * Math.pow(Math.abs(s), 2 / N)
    );
  };
  const sampleCurve = (t0, t1, closed) => {
    const pts = [];
    const STEPS = 110;
    for (let i = 0; i <= (closed ? STEPS - 1 : STEPS); i++) {
      const t = (t0 + ((t1 - t0) * i) / STEPS) % 1;
      const p = planPoint(t);
      pts.push(new THREE.Vector3(p.x, 0, p.y));
    }
    return new THREE.CatmullRomCurve3(pts, closed, "centripetal");
  };

  /* ---------- wall layers ---------- */
  const LAYERS = 20;
  const LAYER_STEP = 0.105;
  const BEAD_R = 0.082;
  const WALL_TOP = LAYERS * LAYER_STEP;
  // door: front (t=0.25, +z). window: +x side (t=0)
  const DOOR = { from: 0, to: 8, t0: 0.305, t1: 1.195 };   // open curve skipping door gap
  const WIN = { from: 11, to: 16, t0: 0.05, t1: 0.95 };    // gap across t=0

  const concreteMat = () =>
    new THREE.MeshStandardMaterial({
      color: 0xa89d8a,
      roughness: 0.88,
      metalness: 0.02,
      emissive: 0xff4e26,
      emissiveIntensity: 0,
    });

  const layers = [];
  const house = new THREE.Group();
  scene.add(house);

  const buildLayers = () => {
    for (let i = 0; i < LAYERS; i++) {
      let curve, closed;
      if (i >= DOOR.from && i <= DOOR.to) { curve = sampleCurve(DOOR.t0, DOOR.t1, false); closed = false; }
      else if (i >= WIN.from && i <= WIN.to) { curve = sampleCurve(WIN.t0, WIN.t1, false); closed = false; }
      else { curve = sampleCurve(0, 1, true); closed = true; }

      const geo = new THREE.TubeGeometry(curve, 160, BEAD_R, 9, closed);
      const mesh = new THREE.Mesh(geo, concreteMat());
      mesh.scale.y = 0.72;                 // squashed extrusion bead
      mesh.position.y = BEAD_R * 0.72 + i * LAYER_STEP;
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.visible = false;
      geo.setDrawRange(0, 0);
      house.add(mesh);
      layers.push({ mesh, curve, indexCount: geo.index.count, coolAt: 0 });
    }
  };
  buildLayers();

  /* ---------- finishing details ---------- */
  const finishGroup = new THREE.Group();
  scene.add(finishGroup);

  // roof slab from plan shape
  const roofShape = new THREE.Shape();
  for (let i = 0; i <= 80; i++) {
    const p = planPoint(i / 80);
    i === 0 ? roofShape.moveTo(p.x * 1.07, p.y * 1.07) : roofShape.lineTo(p.x * 1.07, p.y * 1.07);
  }
  const roof = new THREE.Mesh(
    new THREE.ExtrudeGeometry(roofShape, { depth: 0.13, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }),
    new THREE.MeshStandardMaterial({ color: 0x474239, roughness: 0.7, metalness: 0.15 })
  );
  roof.rotation.x = -Math.PI / 2;
  roof.castShadow = true;
  finishGroup.add(roof);
  const ROOF_Y = WALL_TOP + 0.02;

  // door panel in the gap (front, +z)
  const doorH = DOOR.to * LAYER_STEP + 0.18;
  const door = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, doorH, 0.07),
    new THREE.MeshStandardMaterial({ color: 0x17181c, roughness: 0.45, metalness: 0.5 })
  );
  door.position.set(0, doorH / 2, B - 0.02);
  finishGroup.add(door);
  const handle = new THREE.Mesh(
    new THREE.BoxGeometry(0.025, 0.3, 0.02),
    new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0xff5c38, emissiveIntensity: 1.4 })
  );
  handle.position.set(0.24, doorH / 2, B + 0.03);
  finishGroup.add(handle);

  // interior warm light (spills from window + door seam)
  const interior = new THREE.PointLight(0xffa168, 0, 5, 2);
  interior.position.set(0, 1.0, 0);
  finishGroup.add(interior);

  /* ---------- gantry printer ---------- */
  const metal = new THREE.MeshStandardMaterial({ color: 0x3a352c, roughness: 0.5, metalness: 0.55 });
  const emberMat = new THREE.MeshStandardMaterial({ color: 0xe8472b, roughness: 0.4, metalness: 0.3, emissive: 0xe8472b, emissiveIntensity: 0.25 });

  const RAIL_X = 2.75, BEAM_Y = WALL_TOP + 0.95;
  for (const sx of [-1, 1]) {
    const r = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 5.6), metal);
    r.position.set(sx * RAIL_X, 0.05, 0);
    r.castShadow = true;
    scene.add(r);
  }
  const portal = new THREE.Group();
  for (const sx of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.09, BEAM_Y, 0.09), metal);
    post.position.set(sx * RAIL_X, BEAM_Y / 2, 0);
    post.castShadow = true;
    portal.add(post);
  }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(RAIL_X * 2 + 0.3, 0.13, 0.13), metal);
  beam.position.y = BEAM_Y;
  beam.castShadow = true;
  portal.add(beam);

  const carriage = new THREE.Group();
  const carBody = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 0.3), emberMat);
  carBody.castShadow = true;
  carriage.add(carBody);
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 12), metal);
  carriage.add(tube);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.16, 12), emberMat);
  carriage.add(tip);
  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(0.05, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0xff6a3c })
  );
  carriage.add(glow);
  const nozzleLight = new THREE.PointLight(0xff5c38, 0, 2.6, 2);
  carriage.add(nozzleLight);
  carriage.position.y = BEAM_Y;
  portal.add(carriage);
  scene.add(portal);

  /* ---------- build sequencer ---------- */
  const LAYER_DUR = reduced ? 0 : 0.5;
  const FINISH_DUR = 1.6;
  const HOLD_DUR = 10;
  let phase = "build"; // build | finish | hold
  let layerIdx = 0, phaseT = 0;

  const setNozzle = (point, layerY) => {
    portal.position.z = THREE.MathUtils.lerp(portal.position.z, point.z, 0.35);
    carriage.position.x = THREE.MathUtils.lerp(carriage.position.x, point.x, 0.5);
    const tipY = layerY + 0.22;
    const len = BEAM_Y - 0.1 - tipY;
    tube.scale.y = len;
    tube.position.y = -0.1 - len / 2;
    tip.position.y = -0.1 - len - 0.06;
    glow.position.y = tip.position.y - 0.1;
    nozzleLight.position.y = glow.position.y;
  };

  const setCounter = (v) => {
    if (counterEl) counterEl.textContent = String(Math.max(0, Math.min(180, Math.round(v)))).padStart(3, "0");
  };

  const finishersVisible = (k) => {
    roof.position.y = ROOF_Y + (1 - k) * 1.4;
    roof.material.transparent = true;
    roof.material.opacity = k;
    door.material.transparent = true;
    door.material.opacity = k;
    handle.material.transparent = true;
    handle.material.opacity = k;
    interior.intensity = 1.5 * k;
    finishGroup.visible = k > 0.01;
  };
  finishersVisible(0);

  const resetBuild = () => {
    for (const l of layers) {
      l.mesh.visible = false;
      l.mesh.geometry.setDrawRange(0, 0);
      l.mesh.material.emissiveIntensity = 0;
      l.coolAt = 0;
    }
    finishersVisible(0);
    phase = "build";
    layerIdx = 0;
    phaseT = 0;
    setCounter(0);
  };

  if (reduced) {
    for (const l of layers) {
      l.mesh.visible = true;
      l.mesh.geometry.setDrawRange(0, l.indexCount);
    }
    finishersVisible(1);
    nozzleLight.intensity = 0;
    glow.visible = false;
    phase = "hold";
    setCounter(180);
  }

  /* ---------- camera + loop ---------- */
  const clock = new THREE.Clock();
  let elapsed = 0;
  let running = true;

  new IntersectionObserver((es) => (running = es[0].isIntersecting), { threshold: 0.05 }).observe(mount);

  const resize = () => {
    const w = mount.clientWidth, h = mount.clientHeight;
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(mount);
  resize();

  const animate = () => {
    requestAnimationFrame(animate);
    if (!running) { clock.getDelta(); return; }
    const dt = Math.min(clock.getDelta(), 0.05);
    elapsed += dt;

    // camera orbit
    const az = reduced ? 0.62 : 0.5 + elapsed * 0.11;
    const radius = 7.4, camY = 3.5 + Math.sin(elapsed * 0.3) * 0.12;
    camera.position.set(Math.sin(az) * radius, camY, Math.cos(az) * radius);
    camera.lookAt(0, 1.05, 0);

    // cool freshly printed beads
    for (const l of layers) {
      if (l.mesh.material.emissiveIntensity > 0 && elapsed > l.coolAt) {
        l.mesh.material.emissiveIntensity = Math.max(0, l.mesh.material.emissiveIntensity - dt * 1.3);
      }
    }

    if (phase === "build" && !reduced) {
      phaseT += dt;
      const p = Math.min(phaseT / LAYER_DUR, 1);
      const l = layers[layerIdx];
      l.mesh.visible = true;
      l.mesh.geometry.setDrawRange(0, Math.floor((l.indexCount * p) / 6) * 6);
      l.mesh.material.emissiveIntensity = 0.85;
      l.coolAt = elapsed + 0.25;
      const pt = l.curve.getPointAt(Math.min(p, 0.999));
      setNozzle(pt, l.mesh.position.y);
      nozzleLight.intensity = 2.1;
      glow.visible = true;
      setCounter(((layerIdx + p) / LAYERS) * 180);
      if (p >= 1) {
        layerIdx++;
        phaseT = 0;
        if (layerIdx >= LAYERS) { phase = "finish"; }
      }
    } else if (phase === "finish") {
      phaseT += dt;
      const k = Math.min(phaseT / FINISH_DUR, 1);
      finishersVisible(1 - Math.pow(1 - k, 3));
      nozzleLight.intensity = Math.max(0, 2.1 * (1 - k * 2));
      if (k > 0.5) glow.visible = false;
      portal.position.z = THREE.MathUtils.lerp(portal.position.z, -2.4, dt * 1.6);
      carriage.position.x = THREE.MathUtils.lerp(carriage.position.x, -2.2, dt * 1.6);
      setCounter(180);
      if (k >= 1) { phase = "hold"; phaseT = 0; }
    } else if (phase === "hold") {
      phaseT += dt;
      portal.position.z = THREE.MathUtils.lerp(portal.position.z, -2.4, dt * 1.6);
      if (!reduced && phaseT >= HOLD_DUR) resetBuild();
    }

    renderer.render(scene, camera);
  };
  animate();
}
