import {
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  MathUtils,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from "three";

const vertexShader = `
  attribute float intensity;
  uniform float pixelRatio;
  varying float light;

  void main() {
    light = intensity;
    vec4 point = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * point;
    gl_PointSize = pixelRatio * mix(3.0, 8.5, intensity) * 7.0 / -point.z;
  }
`;

const fragmentShader = `
  uniform float glow;
  varying float light;

  void main() {
    float radius = distance(gl_PointCoord, vec2(0.5));
    float halo = 1.0 - smoothstep(0.08, 0.5, radius);
    float core = 1.0 - smoothstep(0.0, 0.19, radius);
    vec3 brass = mix(vec3(0.92, 0.57, 0.26), vec3(1.0, 0.91, 0.69), core);
    gl_FragColor = vec4(brass, (0.31 * halo + 0.69 * core) * light * glow);
  }
`;

export function mountHeroLights(canvas: HTMLCanvasElement, hero: HTMLElement) {
  // Request WebGL explicitly so a missing context leaves the photo as the fallback.
  const context = canvas.getContext("webgl2", { alpha: true, powerPreference: "low-power" });
  if (!context) return;

  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.1, 20);
  camera.position.z = 7.4;

  const geometry = new BufferGeometry();
  const positions: number[] = [];
  const intensities: number[] = [];
  for (let index = 1; index <= 52; index++) {
    const x = ((index * 0.618034) % 1 - 0.5) * 6.5;
    const y = ((index * 0.438447) % 1 - 0.38) * 3.8;
    const z = ((index * 0.754878) % 1 - 0.5) * 3;
    positions.push(x, y, z);
    intensities.push(0.38 + (index * 0.56984) % 0.62);
  }
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("intensity", new Float32BufferAttribute(intensities, 1));

  const pixelRatio = { value: 1 };
  const glow = { value: 0 };
  const material = new ShaderMaterial({
    uniforms: { pixelRatio, glow },
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
  });

  const lights = new Group();
  lights.add(new Points(geometry, material));
  scene.add(lights);

  const pointer = new Vector2();
  const target = new Vector2();
  let frame = 0;
  let startedAt: number | undefined;
  let previousFrame: number | undefined;
  const heroBounds = hero.getBoundingClientRect();
  let onScreen = heroBounds.bottom > 0 && heroBounds.top < window.innerHeight;
  let contextLost = false;

  function requestFrame() {
    if (!frame && onScreen && !document.hidden && !contextLost) {
      frame = requestAnimationFrame(render);
    }
  }

  function stopFrame() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousFrame = undefined;
  }

  function render(now: number) {
    frame = 0;
    startedAt ??= now;
    const elapsed = now - (previousFrame ?? now - 16);
    previousFrame = now;

    // A finite entrance and a damped response to pointer movement.
    const progress = Math.min(1, (now - startedAt) / 2300);
    const arrival = 1 - (1 - progress) ** 3;
    pointer.lerp(target, 1 - Math.exp(-Math.min(elapsed, 50) / 120));

    glow.value = arrival * 0.98;
    lights.position.set(pointer.x * 0.34, pointer.y * 0.19 - 0.23 * (1 - arrival), 0);
    lights.rotation.set(-pointer.y * 0.1, pointer.x * 0.16, -0.028 * (1 - arrival));
    renderer.render(scene, camera);
    if (!canvas.dataset.heroLightsReady) canvas.dataset.heroLightsReady = "true";

    if (progress < 1 || pointer.distanceToSquared(target) > 0.00001) {
      requestFrame();
    } else {
      previousFrame = undefined;
    }
  }

  function resize() {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;

    pixelRatio.value = Math.min(window.devicePixelRatio, 1.5);
    renderer.setPixelRatio(pixelRatio.value);
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    requestFrame();
  }

  function movePointer(event: PointerEvent) {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

    const { left, top, width, height } = hero.getBoundingClientRect();
    target.set(
      MathUtils.clamp(((event.clientX - left) / width) * 2 - 1, -1, 1),
      MathUtils.clamp(1 - ((event.clientY - top) / height) * 2, -1, 1),
    );
    requestFrame();
  }

  function resetPointer() {
    target.set(0, 0);
    requestFrame();
  }

  function handleVisibility() {
    if (document.hidden) stopFrame();
    else requestFrame();
  }

  function handleContextLoss(event: Event) {
    event.preventDefault();
    contextLost = true;
    delete canvas.dataset.heroLightsReady;
    stopFrame();
  }

  function handleContextRestore() {
    contextLost = false;
    resize();
  }

  const sizeObserver = new ResizeObserver(resize);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen) requestFrame();
    else stopFrame();
  });

  sizeObserver.observe(canvas);
  visibilityObserver.observe(hero);
  hero.addEventListener("pointermove", movePointer, { passive: true });
  hero.addEventListener("pointerleave", resetPointer);
  document.addEventListener("visibilitychange", handleVisibility);
  canvas.addEventListener("webglcontextlost", handleContextLoss);
  canvas.addEventListener("webglcontextrestored", handleContextRestore);
  resize();

  return () => {
    stopFrame();
    delete canvas.dataset.heroLightsReady;
    sizeObserver.disconnect();
    visibilityObserver.disconnect();
    hero.removeEventListener("pointermove", movePointer);
    hero.removeEventListener("pointerleave", resetPointer);
    document.removeEventListener("visibilitychange", handleVisibility);
    canvas.removeEventListener("webglcontextlost", handleContextLoss);
    canvas.removeEventListener("webglcontextrestored", handleContextRestore);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}
