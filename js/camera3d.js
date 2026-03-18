/* ===================================
   3D CINEMA CAMERA - Three.js
   =================================== */

function initCamera3D() {
  const canvas = document.getElementById('cameraCanvas');
  if (!canvas) return;

  const scene = new THREE.Scene();

  const width = canvas.clientWidth;
  const height = canvas.clientHeight;

  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  camera.position.set(4, 3, 5);
  camera.lookAt(0, 0.3, 0);

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  // Lighting
  const ambientLight = new THREE.AmbientLight(0x404050, 0.6);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffeedd, 1.2);
  keyLight.position.set(5, 8, 5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 1024;
  keyLight.shadow.mapSize.height = 1024;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x8899cc, 0.4);
  fillLight.position.set(-5, 3, -3);
  scene.add(fillLight);

  const rimLight = new THREE.PointLight(0xe8a849, 0.8, 20);
  rimLight.position.set(-3, 4, -4);
  scene.add(rimLight);

  const underGlow = new THREE.PointLight(0xe8a849, 0.3, 10);
  underGlow.position.set(0, -2, 2);
  scene.add(underGlow);

  // Materials
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x2a2a2e,
    roughness: 0.4,
    metalness: 0.8
  });

  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x1a1a1e,
    roughness: 0.6,
    metalness: 0.5
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: 0xe8a849,
    roughness: 0.3,
    metalness: 0.9,
    emissive: 0xe8a849,
    emissiveIntensity: 0.15
  });

  const lensMat = new THREE.MeshStandardMaterial({
    color: 0x111122,
    roughness: 0.05,
    metalness: 1.0
  });

  const lensGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x1a1a3e,
    roughness: 0.0,
    metalness: 0.1,
    transmission: 0.6,
    thickness: 0.5,
    clearcoat: 1.0,
    clearcoatRoughness: 0.0,
    reflectivity: 1.0
  });

  const redMat = new THREE.MeshStandardMaterial({
    color: 0xff2222,
    roughness: 0.3,
    metalness: 0.5,
    emissive: 0xff0000,
    emissiveIntensity: 0.4
  });

  const gripMat = new THREE.MeshStandardMaterial({
    color: 0x222222,
    roughness: 0.9,
    metalness: 0.1
  });

  const screenMat = new THREE.MeshStandardMaterial({
    color: 0x001122,
    roughness: 0.1,
    metalness: 0.3,
    emissive: 0x002244,
    emissiveIntensity: 0.2
  });

  // Camera Group
  const cameraGroup = new THREE.Group();

  // --- CAMERA BODY ---
  const bodyGeo = new THREE.BoxGeometry(2.4, 1.4, 1.6);
  bodyGeo.translate(0, 0, 0);
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.castShadow = true;
  cameraGroup.add(body);

  // Top chamfer
  const topGeo = new THREE.BoxGeometry(2.2, 0.2, 1.4);
  const topPlate = new THREE.Mesh(topGeo, darkMat);
  topPlate.position.set(0, 0.8, 0);
  cameraGroup.add(topPlate);

  // --- LENS MOUNT ---
  const mountGeo = new THREE.CylinderGeometry(0.7, 0.7, 0.15, 32);
  const mount = new THREE.Mesh(mountGeo, darkMat);
  mount.rotation.x = Math.PI / 2;
  mount.position.set(0, 0, 0.87);
  cameraGroup.add(mount);

  // --- LENS BARREL ---
  const lensBarrelGeo = new THREE.CylinderGeometry(0.55, 0.6, 1.8, 32);
  const lensBarrel = new THREE.Mesh(lensBarrelGeo, lensMat);
  lensBarrel.rotation.x = Math.PI / 2;
  lensBarrel.position.set(0, 0, 1.75);
  lensBarrel.castShadow = true;
  cameraGroup.add(lensBarrel);

  // Focus ring
  const focusRingGeo = new THREE.TorusGeometry(0.58, 0.06, 8, 32);
  const focusRing = new THREE.Mesh(focusRingGeo, accentMat);
  focusRing.position.set(0, 0, 1.3);
  cameraGroup.add(focusRing);

  // Zoom ring
  const zoomRingGeo = new THREE.TorusGeometry(0.57, 0.05, 8, 32);
  const zoomRing = new THREE.Mesh(zoomRingGeo, gripMat);
  zoomRing.position.set(0, 0, 2.0);
  cameraGroup.add(zoomRing);

  // Lens hood
  const hoodGeo = new THREE.CylinderGeometry(0.62, 0.55, 0.4, 32, 1, true);
  const hood = new THREE.Mesh(hoodGeo, darkMat);
  hood.rotation.x = Math.PI / 2;
  hood.position.set(0, 0, 2.85);
  cameraGroup.add(hood);

  // Front glass element
  const glassGeo = new THREE.CircleGeometry(0.5, 32);
  const glass = new THREE.Mesh(glassGeo, lensGlassMat);
  glass.position.set(0, 0, 3.04);
  cameraGroup.add(glass);

  // Inner lens ring (visible through glass)
  const innerRingGeo = new THREE.RingGeometry(0.15, 0.3, 32);
  const innerRing = new THREE.Mesh(innerRingGeo, new THREE.MeshStandardMaterial({
    color: 0x000011,
    roughness: 0.0,
    metalness: 1.0
  }));
  innerRing.position.set(0, 0, 3.03);
  cameraGroup.add(innerRing);

  // --- VIEWFINDER ---
  const vfBodyGeo = new THREE.BoxGeometry(0.5, 0.4, 0.6);
  const vfBody = new THREE.Mesh(vfBodyGeo, darkMat);
  vfBody.position.set(-0.6, 0.9, -0.3);
  cameraGroup.add(vfBody);

  const vfEyeGeo = new THREE.CylinderGeometry(0.15, 0.18, 0.3, 16);
  const vfEye = new THREE.Mesh(vfEyeGeo, gripMat);
  vfEye.rotation.x = Math.PI / 2;
  vfEye.position.set(-0.6, 0.9, -0.75);
  cameraGroup.add(vfEye);

  // --- TOP HANDLE ---
  const handleBaseGeo = new THREE.BoxGeometry(1.6, 0.12, 0.3);
  const handleBase = new THREE.Mesh(handleBaseGeo, bodyMat);
  handleBase.position.set(0.2, 1.2, 0);
  cameraGroup.add(handleBase);

  const handlePostGeo1 = new THREE.BoxGeometry(0.12, 0.3, 0.3);
  const handlePost1 = new THREE.Mesh(handlePostGeo1, bodyMat);
  handlePost1.position.set(-0.5, 1.0, 0);
  cameraGroup.add(handlePost1);

  const handlePostGeo2 = new THREE.BoxGeometry(0.12, 0.3, 0.3);
  const handlePost2 = new THREE.Mesh(handlePostGeo2, bodyMat);
  handlePost2.position.set(0.9, 1.0, 0);
  cameraGroup.add(handlePost2);

  // --- RECORD BUTTON ---
  const recGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.05, 16);
  const recBtn = new THREE.Mesh(recGeo, redMat);
  recBtn.position.set(0.8, 0.87, 0);
  recBtn.rotation.x = Math.PI / 2;
  cameraGroup.add(recBtn);

  // --- SIDE SCREEN ---
  const screenGeo = new THREE.BoxGeometry(0.05, 0.7, 0.9);
  const screen = new THREE.Mesh(screenGeo, screenMat);
  screen.position.set(-1.25, 0.2, 0);
  cameraGroup.add(screen);

  const screenFrameGeo = new THREE.BoxGeometry(0.06, 0.8, 1.0);
  const screenFrame = new THREE.Mesh(screenFrameGeo, darkMat);
  screenFrame.position.set(-1.24, 0.2, 0);
  cameraGroup.add(screenFrame);

  // --- RIGHT GRIP ---
  const gripGeo = new THREE.BoxGeometry(0.35, 1.0, 0.9);
  const grip = new THREE.Mesh(gripGeo, gripMat);
  grip.position.set(1.35, -0.1, 0);
  cameraGroup.add(grip);

  // Grip accent lines
  for (let i = 0; i < 5; i++) {
    const lineGeo = new THREE.BoxGeometry(0.36, 0.02, 0.7);
    const line = new THREE.Mesh(lineGeo, darkMat);
    line.position.set(1.35, -0.4 + i * 0.15, 0);
    cameraGroup.add(line);
  }

  // --- BOTTOM PLATE / RAIL ---
  const bottomGeo = new THREE.BoxGeometry(3.0, 0.15, 0.5);
  const bottom = new THREE.Mesh(bottomGeo, bodyMat);
  bottom.position.set(0.1, -0.85, 0);
  cameraGroup.add(bottom);

  // Rail rods
  const rodMat = new THREE.MeshStandardMaterial({
    color: 0x888888,
    roughness: 0.2,
    metalness: 0.9
  });
  const rodGeo = new THREE.CylinderGeometry(0.04, 0.04, 3.5, 8);

  const rod1 = new THREE.Mesh(rodGeo, rodMat);
  rod1.rotation.x = Math.PI / 2;
  rod1.position.set(0.1, -0.7, 0.3);
  cameraGroup.add(rod1);

  const rod2 = new THREE.Mesh(rodGeo, rodMat);
  rod2.rotation.x = Math.PI / 2;
  rod2.position.set(0.1, -0.7, -0.3);
  cameraGroup.add(rod2);

  // --- ACCENT DETAILS ---
  // Brand label area
  const labelGeo = new THREE.BoxGeometry(0.8, 0.15, 0.01);
  const label = new THREE.Mesh(labelGeo, accentMat);
  label.position.set(0.4, 0.55, 0.81);
  cameraGroup.add(label);

  // Side accent stripe
  const stripeGeo = new THREE.BoxGeometry(0.01, 0.08, 1.2);
  const stripe = new THREE.Mesh(stripeGeo, accentMat);
  stripe.position.set(1.21, 0.55, 0);
  cameraGroup.add(stripe);

  // --- GROUND PLANE ---
  const groundGeo = new THREE.PlaneGeometry(20, 20);
  const groundMat = new THREE.ShadowMaterial({ opacity: 0.3 });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -1.2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Position camera group
  cameraGroup.position.set(0, 0.3, 0);
  scene.add(cameraGroup);

  // --- FLOATING PARTICLES ---
  const particlesCount = 60;
  const particlesGeometry = new THREE.BufferGeometry();
  const posArray = new Float32Array(particlesCount * 3);
  for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 12;
  }
  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
  const particlesMat = new THREE.PointsMaterial({
    size: 0.03,
    color: 0xe8a849,
    transparent: true,
    opacity: 0.5,
    sizeAttenuation: true
  });
  const particles = new THREE.Points(particlesGeometry, particlesMat);
  scene.add(particles);

  // --- MOUSE INTERACTION ---
  let isDragging = false;
  let previousMouse = { x: 0, y: 0 };
  let rotationTarget = { x: 0, y: 0 };
  let autoRotate = true;

  canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    autoRotate = false;
    previousMouse = { x: e.clientX, y: e.clientY };
  });

  canvas.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - previousMouse.x;
    const deltaY = e.clientY - previousMouse.y;
    rotationTarget.y += deltaX * 0.008;
    rotationTarget.x += deltaY * 0.005;
    rotationTarget.x = Math.max(-0.5, Math.min(0.5, rotationTarget.x));
    previousMouse = { x: e.clientX, y: e.clientY };
  });

  canvas.addEventListener('mouseup', () => {
    isDragging = false;
    setTimeout(() => { autoRotate = true; }, 3000);
  });

  canvas.addEventListener('mouseleave', () => {
    isDragging = false;
    setTimeout(() => { autoRotate = true; }, 3000);
  });

  // Touch support
  canvas.addEventListener('touchstart', (e) => {
    isDragging = true;
    autoRotate = false;
    const touch = e.touches[0];
    previousMouse = { x: touch.clientX, y: touch.clientY };
  });

  canvas.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const touch = e.touches[0];
    const deltaX = touch.clientX - previousMouse.x;
    const deltaY = touch.clientY - previousMouse.y;
    rotationTarget.y += deltaX * 0.008;
    rotationTarget.x += deltaY * 0.005;
    rotationTarget.x = Math.max(-0.5, Math.min(0.5, rotationTarget.x));
    previousMouse = { x: touch.clientX, y: touch.clientY };
  }, { passive: false });

  canvas.addEventListener('touchend', () => {
    isDragging = false;
    setTimeout(() => { autoRotate = true; }, 3000);
  });

  // --- ANIMATION LOOP ---
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();

    // Auto rotation
    if (autoRotate) {
      rotationTarget.y += 0.003;
    }

    // Smooth rotation
    cameraGroup.rotation.y += (rotationTarget.y - cameraGroup.rotation.y) * 0.05;
    cameraGroup.rotation.x += (rotationTarget.x - cameraGroup.rotation.x) * 0.05;

    // Subtle floating
    cameraGroup.position.y = 0.3 + Math.sin(elapsed * 0.8) * 0.08;

    // Particle animation
    particles.rotation.y = elapsed * 0.03;
    particles.rotation.x = elapsed * 0.01;

    // Pulsing record button
    recBtn.material.emissiveIntensity = 0.3 + Math.sin(elapsed * 3) * 0.2;

    // Focus ring subtle rotation
    focusRing.rotation.z = elapsed * 0.2;

    renderer.render(scene, camera);
  }

  animate();

  // --- RESIZE ---
  function onResize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  window.addEventListener('resize', onResize);
}
