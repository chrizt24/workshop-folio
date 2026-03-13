const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector('#bg'),
  antialias: true,
  alpha: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0x4ec94e, 2, 100);
pointLight.position.set(5, 5, 5);
scene.add(pointLight);

// GEOMETRY — swap options in Reference section
const geometry = new THREE.OctahedronGeometry(1.5); // ←
    

// MATERIAL — NormalMaterial shows immediately, no lights needed
// Swap for any option in the Reference section once it's working
const material = new THREE.MeshStandardMaterial({
  color: 0x4ec94e,    // ← hex colour
  roughness: 1,     // 0 = mirror · 1 = matte
  metalness: 0.5,     // 0 = plastic · 1 = metal
  wireframe: true,   // try true for edge-only look
});

const shape = new THREE.Mesh(geometry, material);
scene.add(shape);

// Draw once so you can see the shape — Block D replaces this with the loop
renderer.render(scene, camera);

// Variables — declared before animate()
let isDragging = false;
let previousMouse = { x: 0, y: 0 };
let velocity = { x: 0, y: 0 };

// Animation loop
function animate() {
  requestAnimationFrame(animate);

  if (!isDragging) {
    shape.rotation.y += velocity.x;
    shape.rotation.x += velocity.y;
    velocity.x *= 0.92;               // ← friction
    velocity.y *= 0.92;

    if (Math.abs(velocity.x) < 0.0005) {
      shape.rotation.y += 0.006;      // ← auto-spin speed
    }
  }

  renderer.render(scene, camera);
}
animate();

// Resize handler
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Drag to rotate
window.addEventListener('mousedown', (e) => {
  isDragging = true;
  previousMouse = { x: e.clientX, y: e.clientY };
  velocity = { x: 0, y: 0 };
});

window.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  const dx = e.clientX - previousMouse.x;
  const dy = e.clientY - previousMouse.y;
  shape.rotation.y += dx * 0.005;    // ← drag sensitivity
  shape.rotation.x += dy * 0.009;
  velocity.x = dx * 0.008;
  velocity.y = dy * 0.008;
  previousMouse = { x: e.clientX, y: e.clientY };
});

window.addEventListener('mouseup', () => { isDragging = false; });

// Scroll to zoom
window.addEventListener('wheel', (e) => {
  camera.position.z += e.deltaY * 0.005;
  camera.position.z = Math.max(2, Math.min(12, camera.position.z));
});