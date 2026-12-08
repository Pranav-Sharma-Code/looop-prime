// Looop Prime System — interactive 3D fire alarm panel preview (Three.js)

(function () {
  const canvas = document.querySelector('#deviceCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const stage = canvas.closest('.device-stage');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0.2, 6.2);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  /* ---- Lighting (warm, fire-lit feel) ---- */
  scene.add(new THREE.AmbientLight(0xfff3e0, 0.55));

  const key = new THREE.DirectionalLight(0xffffff, 0.9);
  key.position.set(3, 4, 5);
  scene.add(key);

  const flameLight = new THREE.PointLight(0xef6a2e, 2.2, 10, 2);
  flameLight.position.set(-2.2, -1, 2.5);
  scene.add(flameLight);

  const rimLight = new THREE.PointLight(0xf3b613, 1.1, 10, 2);
  rimLight.position.set(2.5, 2, -2);
  scene.add(rimLight);

  /* ---- Panel group ---- */
  const panel = new THREE.Group();
  scene.add(panel);

  const bezelMat = new THREE.MeshStandardMaterial({ color: 0x111110, roughness: 0.6, metalness: 0.2 });
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf3f1ea, roughness: 0.75, metalness: 0.05 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xd2311f, roughness: 0.4, metalness: 0.3 });

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(2.15, 2.85, 0.22), bezelMat);
  bezel.position.z = -0.06;
  panel.add(bezel);

  const body = new THREE.Mesh(new THREE.BoxGeometry(2, 2.7, 0.24), bodyMat);
  panel.add(body);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2, 0.14, 0.26), redMat);
  stripe.position.y = 1.2;
  panel.add(stripe);

  /* Screen */
  const screenMat = new THREE.MeshStandardMaterial({ color: 0x0c1a14, roughness: 0.3, metalness: 0.1, emissive: 0x0e2a1e, emissiveIntensity: 0.6 });
  const screen = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.9, 0.05), screenMat);
  screen.position.set(0, 0.55, 0.15);
  panel.add(screen);

  const scanLineMat = new THREE.MeshBasicMaterial({ color: 0x3ee06b });
  for (let i = 0; i < 3; i++) {
    const line = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 0.045), scanLineMat);
    line.position.set(0, 0.55 + 0.26 - i * 0.26, 0.18);
    panel.add(line);
  }

  /* LED row */
  const ledColors = [0x3ee06b, 0x3ee06b, 0xf3b613, 0x3ee06b, 0xd2311f, 0x3ee06b];
  const leds = [];
  const ledCount = ledColors.length;
  const ledSpacing = 1.6 / (ledCount - 1);
  for (let i = 0; i < ledCount; i++) {
    const mat = new THREE.MeshStandardMaterial({ color: ledColors[i], emissive: ledColors[i], emissiveIntensity: 1 });
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 16), mat);
    led.position.set(-0.8 + i * ledSpacing, -0.15, 0.17);
    panel.add(led);
    leds.push({ mesh: led, phase: Math.random() * Math.PI * 2, speed: 1.4 + Math.random() * 1.2, baseColor: ledColors[i] });
  }

  /* Keypad */
  const keyMat = new THREE.MeshStandardMaterial({ color: 0xd8d4c6, roughness: 0.6 });
  const cols = 3, rows = 3;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const key3 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.08), keyMat);
      key3.position.set(-0.4 + c * 0.4, -0.65 - r * 0.28, 0.17);
      panel.add(key3);
    }
  }

  /* Labels — thin emissive bar as a nameplate */
  const nameplateMat = new THREE.MeshStandardMaterial({ color: 0x111110, roughness: 0.5 });
  const nameplate = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.18, 0.05), nameplateMat);
  nameplate.position.set(0, -1.25, 0.15);
  panel.add(nameplate);

  panel.rotation.y = -0.25;

  /* ---- Drag-to-rotate control (hand-rolled, no addons needed) ---- */
  let dragging = false;
  let lastX = 0, lastY = 0;
  let velX = 0, velY = 0;
  const maxTiltX = 0.45;

  const pointerDown = (e) => {
    dragging = true;
    lastX = e.clientX; lastY = e.clientY;
    velX = 0; velY = 0;
    canvas.setPointerCapture?.(e.pointerId);
  };
  const pointerMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    velX = dx * 0.006;
    velY = dy * 0.006;
    panel.rotation.y += velX;
    panel.rotation.x = Math.max(-maxTiltX, Math.min(maxTiltX, panel.rotation.x + velY));
  };
  const pointerUp = () => { dragging = false; };

  canvas.addEventListener('pointerdown', pointerDown);
  window.addEventListener('pointermove', pointerMove);
  window.addEventListener('pointerup', pointerUp);

  /* ---- Resize ---- */
  const resize = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize);

  /* ---- Render loop, paused off-screen ---- */
  let running = false;
  let raf = null;
  const clock = new THREE.Clock();

  const animate = () => {
    const t = clock.getElapsedTime();
    leds.forEach(l => {
      const pulse = (Math.sin(t * l.speed + l.phase) + 1) / 2;
      l.mesh.material.emissiveIntensity = 0.3 + pulse * 1.4;
    });
    flameLight.intensity = 1.9 + Math.sin(t * 6.5) * 0.3 + Math.sin(t * 13) * 0.15;

    if (dragging) {
      // reset decay while actively dragging
    } else if (Math.abs(velX) > 0.0003 || Math.abs(velY) > 0.0003) {
      // momentum after release
      panel.rotation.y += velX;
      panel.rotation.x = Math.max(-maxTiltX, Math.min(maxTiltX, panel.rotation.x + velY));
      velX *= 0.94;
      velY *= 0.94;
    } else if (!reducedMotion) {
      panel.rotation.y += 0.0032;
      panel.rotation.x += (0 - panel.rotation.x) * 0.02;
    }

    renderer.render(scene, camera);
    if (running) raf = requestAnimationFrame(animate);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      running = entry.isIntersecting;
      if (running && !raf) animate();
      if (!running && raf) { cancelAnimationFrame(raf); raf = null; }
    });
  }, { threshold: 0.1 });
  io.observe(stage);
})();
