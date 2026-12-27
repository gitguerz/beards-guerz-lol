// Beards & Shears Barber Shop — 3D Gaussian-Splat Strop-Dust & Brass-Sheen Atmosphere
// Two-layer Normal + AdditiveBlending splats, scroll scene palette morphing,
// kinetic brass/steel sheen burst when building a chair ticket, mobile particle capping,
// subtle desktop pointer parallax, and instant Pause motion support.
(async () => {
  const canvas = document.getElementById('splat-canvas');
  if (!canvas) return;

  let THREE;
  try {
    THREE = await import('https://esm.sh/three@0.170.0');
  } catch {
    return;
  }

  const isMobile = window.matchMedia('(max-width: 760px)').matches;
  const reducedMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reducedMQ.matches || Boolean(window.beardsMotion && window.beardsMotion.isPaused());

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 16;

  function makeGaussianTex() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0.0, 'rgba(255,255,255,1.0)');
    g.addColorStop(0.3, 'rgba(255,255,255,0.62)');
    g.addColorStop(0.68, 'rgba(255,255,255,0.14)');
    g.addColorStop(1.0, 'rgba(255,255,255,0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  const tex = makeGaussianTex();

  const PALETTES = {
    hero:    [0x8e4a22, 0xd8a13d, 0xc8d0d8],
    why:     [0xb56c3d, 0xd8a13d, 0x8e4a22],
    menu:    [0xd8a13d, 0xefe3cc, 0x8e4a22],
    inside:  [0x8e4a22, 0xc8d0d8, 0xd8a13d],
    reviews: [0xb87e1b, 0x8e4a22, 0xc8d0d8],
    visit:   [0xd8a13d, 0xc8d0d8, 0xb56c3d]
  };

  const currentColors = PALETTES.hero.map((hex) => new THREE.Color(hex));
  const targetColors = PALETTES.hero.map((hex) => new THREE.Color(hex));

  function buildLayer(count, size, opacity, blending) {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const basePos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const seed = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 28;
      const y = (Math.random() - 0.5) * 18;
      const z = (Math.random() - 0.5) * 10 - 2;
      pos[i * 3] = basePos[i * 3] = x;
      pos[i * 3 + 1] = basePos[i * 3 + 1] = y;
      pos[i * 3 + 2] = basePos[i * 3 + 2] = z;
      seed[i] = Math.random() * Math.PI * 2;
      const c = currentColors[i % 3];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));

    const mat = new THREE.PointsMaterial({
      size,
      map: tex,
      transparent: true,
      opacity,
      depthWrite: false,
      vertexColors: true,
      blending,
      sizeAttenuation: true
    });

    const points = new THREE.Points(geo, mat);
    scene.add(points);
    return { points, geo, basePos, seed, count };
  }

  const baseCount = isMobile ? 58 : 120;
  const glowCount = isMobile ? 26 : 54;
  const layerBase = buildLayer(baseCount, isMobile ? 2.4 : 3.1, 0.22, THREE.NormalBlending);
  const layerGlow = buildLayer(glowCount, isMobile ? 1.5 : 2.1, 0.34, THREE.AdditiveBlending);

  let burst = 0;
  let targetX = 0;
  let targetY = 0;

  window.addEventListener('beards:scene', (e) => {
    const key = (e.detail && e.detail.scene) || 'hero';
    const pal = PALETTES[key] || PALETTES.hero;
    pal.forEach((hex, idx) => targetColors[idx].setHex(hex));
  });

  window.addEventListener('beards:ticket', () => {
    if (paused) return;
    burst = Math.min(1.5, burst + 0.85);
  });

  window.addEventListener('beards:motion', (e) => {
    paused = Boolean(e.detail && e.detail.paused);
    if (!paused) {
      lastTime = performance.now();
      requestAnimationFrame(loop);
    } else {
      renderer.render(scene, camera);
    }
  });

  if (!isMobile) {
    window.addEventListener('pointermove', (e) => {
      targetX = ((e.clientX / window.innerWidth) - 0.5) * 1.05;
      targetY = ((e.clientY / window.innerHeight) - 0.5) * -0.65;
    }, { passive: true });
  }

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    if (paused) renderer.render(scene, camera);
  }, { passive: true });

  let elapsed = 0;
  let lastTime = performance.now();

  function updateLayer(layer, t, speed) {
    const posAttr = layer.geo.attributes.position;
    const colAttr = layer.geo.attributes.color;
    const pos = posAttr.array;
    const col = colAttr.array;
    const { basePos, seed, count } = layer;

    for (let i = 0; i < count; i++) {
      const s = seed[i];
      const ix = i * 3;
      const bx = basePos[ix];
      const by = basePos[ix + 1];
      const bz = basePos[ix + 2];

      const kick = burst * (0.4 + (i % 4) * 0.15);
      pos[ix] = bx + Math.sin(t * speed + s) * (0.5 + kick * 0.55);
      pos[ix + 1] = by + Math.cos(t * speed * 0.82 + s) * (0.45 + kick * 0.45);
      pos[ix + 2] = bz + Math.sin(t * 0.28 + s) * 0.35;

      const c = currentColors[i % 3];
      col[ix] = c.r;
      col[ix + 1] = c.g;
      col[ix + 2] = c.b;
    }
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
  }

  function loop(now) {
    if (paused) return;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    elapsed += dt;
    burst = Math.max(0, burst - dt * 1.45);

    for (let i = 0; i < 3; i++) {
      currentColors[i].lerp(targetColors[i], Math.min(1, dt * 3.0));
    }

    camera.position.x += (targetX - camera.position.x) * Math.min(1, dt * 2.5);
    camera.position.y += (targetY - camera.position.y) * Math.min(1, dt * 2.5);
    camera.lookAt(0, 0, 0);

    updateLayer(layerBase, elapsed, 0.3);
    updateLayer(layerGlow, elapsed + 1.8, 0.44);

    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  }

  renderer.render(scene, camera);
  if (!paused) requestAnimationFrame(loop);
})();
