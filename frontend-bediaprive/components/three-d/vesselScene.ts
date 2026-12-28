import * as THREE from "three";

type Profile = [radius: number, height: number][];

/** Outer silhouettes, foot to lip. The inside wall is derived from them. */
const PROFILES: Profile[] = [
  // Bottle vase
  [[0.5, 0], [0.62, 0.12], [0.92, 0.6], [1.04, 1.1], [0.86, 1.65], [0.46, 2.1], [0.3, 2.45], [0.32, 2.8], [0.46, 3.05]],
  // Flared vessel, like the one on the wheel in the hero video
  [[0.86, 0], [0.88, 0.14], [0.76, 0.6], [0.6, 1.1], [0.55, 1.5], [0.62, 1.9], [0.84, 2.25], [1.12, 2.5], [1.3, 2.62]],
  // Moon jar
  [[0.52, 0], [0.66, 0.1], [1.08, 0.5], [1.3, 1.05], [1.28, 1.55], [1.02, 2.02], [0.7, 2.28], [0.6, 2.42], [0.64, 2.54]],
];

const RADIAL = 96;
const WALL = 0.07;
const HOLD_SECONDS = 5;
const MORPH_SECONDS = 2.6;

function latheFrom(profile: Profile) {
  const outer = new THREE.SplineCurve(
    profile.map(([r, y]) => new THREE.Vector2(r, y))
  ).getPoints(70);
  const lip = outer[outer.length - 1];
  const inner = outer
    .slice(6)
    .reverse()
    .map((p) => new THREE.Vector2(Math.max(p.x - WALL, 0.02), p.y));
  const points = [
    new THREE.Vector2(0.001, 0),
    ...outer,
    new THREE.Vector2(lip.x - WALL * 0.5, lip.y + 0.035), // rounded lip
    ...inner,
    new THREE.Vector2(0.001, inner[inner.length - 1].y),
  ];
  return new THREE.LatheGeometry(points, RADIAL);
}

/** Small deterministic wave, seamless around the pot. */
const wave = (x: number, seed: number) =>
  Math.sin(x * 3 + seed) * 0.5 +
  Math.sin(x * 7 + seed * 2.1) * 0.3 +
  Math.sin(x * 16 + seed * 3.7) * 0.2;

function canvas(w: number, h: number) {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  return { el, ctx: el.getContext("2d")! };
}

/**
 * Raw clay at the foot, a pale glaze poured over the shoulder with an uneven
 * drip line, and the fine rings left by fingers on the wheel.
 */
function clayTextures(anisotropy: number) {
  const W = 1024;
  const H = 1024;
  // The lathe's v runs foot -> lip -> inside, so the outside is v 0..0.52.
  const dripY = (x: number) =>
    H * (1 - 0.23) + wave((x / W) * Math.PI * 2, 1.3) * 17;

  const color = canvas(W, H);
  const rough = canvas(W, H);
  const bump = canvas(W, H);

  color.ctx.fillStyle = "#86583a";
  color.ctx.fillRect(0, 0, W, H);
  rough.ctx.fillStyle = "rgb(0,205,0)";
  rough.ctx.fillRect(0, 0, W, H);
  bump.ctx.fillStyle = "#808080";
  bump.ctx.fillRect(0, 0, W, H);

  for (let y = 0; y < H; y += 3) {
    const n = Math.sin(y * 12.9898) * 43758.5453;
    const r = n - Math.floor(n);
    color.ctx.fillStyle = r > 0.5 ? `rgba(60,28,10,${r * 0.2})` : `rgba(236,178,120,${r * 0.22})`;
    color.ctx.fillRect(0, y, W, 2);
    bump.ctx.fillStyle = r > 0.5 ? `rgba(255,255,255,${r * 0.4})` : `rgba(0,0,0,${r * 0.6})`;
    bump.ctx.fillRect(0, y, W, 2);
  }

  const pour = (ctx: CanvasRenderingContext2D, fill: string | CanvasGradient, offset = 0) => {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (let x = 0; x <= W; x += 4) ctx.lineTo(x, dripY(x) + offset);
    ctx.lineTo(W, 0);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  };
  pour(color.ctx, "rgba(60,32,16,0.4)", 7); // darker, wet edge below the glaze
  const glaze = color.ctx.createLinearGradient(0, H * 0.45, 0, H * 0.8);
  glaze.addColorStop(0, "#e9e2d4");
  glaze.addColorStop(0.72, "#dccfb9");
  glaze.addColorStop(1, "#b08a63");
  pour(color.ctx, glaze);
  pour(rough.ctx, "rgb(0,58,0)");
  bump.ctx.globalAlpha = 0.75;
  pour(bump.ctx, "#a8a8a8");

  // Iron speckle in the glaze: makes the turning visible on a round form.
  for (let i = 0; i < 900; i++) {
    const a = Math.sin(i * 91.7) * 9631.17;
    const b = Math.sin(i * 47.3) * 7919.31;
    const x = (a - Math.floor(a)) * W;
    const y = (b - Math.floor(b)) * H;
    if (y > dripY(x)) continue;
    color.ctx.fillStyle = `rgba(92,54,26,${0.25 + (i % 5) * 0.12})`;
    color.ctx.beginPath();
    color.ctx.ellipse(x, y, 1 + (i % 4) * 0.7, 0.8 + (i % 3) * 0.5, 0, 0, Math.PI * 2);
    color.ctx.fill();
  }

  const toTexture = (el: HTMLCanvasElement, srgb = false) => {
    const t = new THREE.CanvasTexture(el);
    t.wrapS = THREE.RepeatWrapping;
    t.anisotropy = anisotropy;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  return {
    map: toTexture(color.el, true),
    roughnessMap: toTexture(rough.el),
    bumpMap: toTexture(bump.el),
  };
}

export function createVesselScene(host: HTMLElement): () => void {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const el = renderer.domElement;
  Object.assign(el.style, { width: "100%", height: "100%", opacity: "0", transition: "opacity 1.2s ease" });
  host.appendChild(el);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);

  // Light falls from the upper right, matching the window in the video.
  const key = new THREE.DirectionalLight("#ffdcb0", 2.9);
  key.position.set(4, 5.5, 3);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 6;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.03;
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 4, bottom: -2 });
  const rim = new THREE.DirectionalLight("#ff9d4d", 2.2);
  rim.position.set(-4, 3, -3.5);
  scene.add(key, rim, new THREE.HemisphereLight("#ffe6c4", "#1b0f08", 0.45));

  const rig = new THREE.Group();
  const wheel = new THREE.Group();
  rig.add(wheel);
  scene.add(rig);

  const [base, ...targets] = PROFILES.map(latheFrom);
  base.morphAttributes.position = targets.map((g) => g.attributes.position as THREE.BufferAttribute);
  base.morphAttributes.normal = targets.map((g) => g.attributes.normal as THREE.BufferAttribute);

  const textures = clayTextures(renderer.capabilities.getMaxAnisotropy());
  const clay = new THREE.MeshPhysicalMaterial({
    ...textures,
    bumpScale: 1.1,
    roughness: 1,
    metalness: 0,
    clearcoat: 0.25,
    clearcoatRoughness: 0.35,
    side: THREE.DoubleSide,
  });
  const vessel = new THREE.Mesh(base, clay);
  vessel.castShadow = vessel.receiveShadow = true;
  // Morphing changes the outline, so skip culling against the first shape.
  vessel.frustumCulled = false;
  wheel.add(vessel);

  const metal = new THREE.MeshStandardMaterial({ color: "#1c1714", roughness: 0.5, metalness: 0.55 });
  const brass = new THREE.MeshStandardMaterial({ color: "#a9824f", roughness: 0.35, metalness: 0.9 });
  // Centring rings cut into the wheel head.
  const grooves = [1.16, 1.42, 1.68].map((r) => {
    const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.012, 96), brass);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -0.002;
    return ring;
  });
  wheel.add(...grooves);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, 0.09, 96), metal);
  disc.position.y = -0.05;
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 0.95, 0.2, 96), metal);
  hub.position.y = -0.19;
  disc.receiveShadow = true;
  wheel.add(disc, hub);

  let frame = 0;
  let visible = true;
  let last = performance.now();
  let clock = 0;
  // Slow devices: first draw fewer pixels and no shadow, then hold still.
  let quality: "full" | "light" | "still" = "full";
  let sampled = 0;
  let sampleMs = 0;
  const pointer = { x: 0, y: 0 };
  const eased = { x: 0, y: 0 };

  const draw = () => {
    camera.position.set(eased.x * 0.9, 2.5 - eased.y * 0.5, 9.4);
    camera.lookAt(0, 1.3, 0);
    renderer.render(scene, camera);
  };

  const tick = (now: number) => {
    const dt = Math.min(Math.max(now - last, 0) / 1000, 0.5);
    last = now;
    sampleMs += dt * 1000;
    if (++sampled === 40) {
      const average = sampleMs / sampled;
      sampled = sampleMs = 0;
      if (quality === "full" && average > 40) {
        quality = "light";
        key.castShadow = false;
        renderer.setPixelRatio(1);
        resize();
      } else if (quality === "light" && average > 90) {
        quality = "still";
        return draw();
      }
    }
    clock += dt;
    wheel.rotation.y += dt * 0.75;

    const step = HOLD_SECONDS + MORPH_SECONDS;
    const phase = clock / step;
    const from = Math.floor(phase) % PROFILES.length;
    const to = (from + 1) % PROFILES.length;
    const t = THREE.MathUtils.smootherstep((phase % 1) * step - HOLD_SECONDS, 0, MORPH_SECONDS);
    const weights = vessel.morphTargetInfluences!;
    weights.fill(0);
    // Index 0 is the base shape, which has no influence of its own.
    if (from > 0) weights[from - 1] = 1 - t;
    if (to > 0) weights[to - 1] = t;

    const ease = 1 - Math.exp(-dt * 4);
    eased.x += (pointer.x - eased.x) * ease;
    eased.y += (pointer.y - eased.y) * ease;
    draw();
    frame = requestAnimationFrame(tick);
  };

  const sync = () => {
    cancelAnimationFrame(frame);
    if (reduceMotion || quality === "still") return draw();
    if (visible && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the whole wheel in view in narrow boxes.
    camera.fov = w / h < 0.9 ? 28 * (0.9 / (w / h)) : 28;
    camera.updateProjectionMatrix();
    draw();
  };

  const onPointer = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };

  const ro = new ResizeObserver(resize);
  ro.observe(host);
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  io.observe(host);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pointermove", onPointer, { passive: true });

  let gone = false;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const reveal = () => {
    if (gone) return;
    draw();
    el.style.opacity = "1";
  };
  new THREE.TextureLoader().load(
    "/images/3d/studio-light.webp",
    (photo) => {
      if (!gone) {
        photo.mapping = THREE.EquirectangularReflectionMapping;
        photo.colorSpace = THREE.SRGBColorSpace;
        scene.environment = pmrem.fromEquirectangular(photo).texture;
        scene.environmentIntensity = 1.5;
        scene.environmentRotation.y = Math.PI * 0.5;
      }
      photo.dispose();
      reveal();
    },
    undefined,
    reveal
  );

  return () => {
    gone = true;
    cancelAnimationFrame(frame);
    ro.disconnect();
    io.disconnect();
    document.removeEventListener("visibilitychange", sync);
    window.removeEventListener("pointermove", onPointer);
    [base, ...targets, disc.geometry, hub.geometry, ...grooves.map((g) => g.geometry)].forEach((g) => g.dispose());
    Object.values(textures).forEach((t) => t.dispose());
    clay.dispose();
    metal.dispose();
    brass.dispose();
    scene.environment?.dispose();
    pmrem.dispose();
    renderer.dispose();
    el.remove();
  };
}
