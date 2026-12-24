import { Camera, Mesh, PlaneGeometry, Scene, ShaderMaterial, WebGLRenderer } from "three";

const sweepDuration = 1450;
const visibleThreshold = 0.35;

const vertexShader = `
  varying vec2 photoUv;

  void main() {
    photoUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float progress;
  uniform float warmth;
  varying vec2 photoUv;

  void main() {
    float path = photoUv.x + 0.24 * (photoUv.y - 0.5);
    float centre = mix(-0.24, 1.24, progress);
    float distanceToLight = (path - centre) / 0.16;
    float light = exp(-distanceToLight * distanceToLight);
    float fade = smoothstep(0.0, 0.24, progress) * (1.0 - smoothstep(0.76, 1.0, progress));
    float height = 0.65 + 0.35 * smoothstep(0.0, 0.8, photoUv.y);
    vec3 glow = mix(vec3(1.0, 0.79, 0.48), vec3(1.0, 0.57, 0.30), warmth);
    gl_FragColor = vec4(glow, light * height * fade * 0.28);
  }
`;

export function mountPhotoLightSweeps(photos: HTMLElement[]) {
  const canvas = document.createElement("canvas");
  canvas.className = "hotel-photo-light-sweep";
  canvas.setAttribute("aria-hidden", "true");
  const context = canvas.getContext("webgl2", {
    alpha: true,
    powerPreference: "low-power",
  });
  if (!context) return;

  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  renderer.setClearColor(0x000000, 0);
  const scene = new Scene();
  const camera = new Camera();
  const plane = new PlaneGeometry(2, 2);
  const progress = { value: 0 };
  const warmth = { value: 0 };
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: { progress, warmth },
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  const mesh = new Mesh(plane, material);
  mesh.frustumCulled = false;
  scene.add(mesh);

  const visible = new Set<HTMLElement>();
  const played = new WeakSet<HTMLElement>();
  let active: HTMLElement | undefined;
  let frame = 0;
  let started: number | undefined;
  let contextLost = false;

  function resize() {
    if (!active) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    renderer.setSize(active.clientWidth, active.clientHeight, false);
  }

  function stopSweep() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (active) resizeObserver.unobserve(active);
    active = undefined;
    started = undefined;
    canvas.remove();
  }

  function startNextSweep() {
    if (active || contextLost || document.hidden) return;

    const next = photos.find((photo) => {
      const image = photo.querySelector("img");
      return visible.has(photo) && !played.has(photo) && image?.complete && image.naturalWidth > 0;
    });
    if (!next) return;

    active = next;
    played.add(next);
    warmth.value = next.dataset.photoLightSweep === "dining" ? 0.85 : 0.16;
    resize();
    resizeObserver.observe(next);
    next.append(canvas);
    frame = requestAnimationFrame(render);
  }

  function render(now: number) {
    started ??= now;
    const fraction = (now - started) / sweepDuration;
    if (fraction >= 1) {
      stopSweep();
      startNextSweep();
      return;
    }

    progress.value = fraction * fraction * (3 - 2 * fraction);
    renderer.render(scene, camera);
    frame = requestAnimationFrame(render);
  }

  function handleVisibility() {
    if (document.hidden) stopSweep();
    else startNextSweep();
  }

  function handleContextLoss(event: Event) {
    event.preventDefault();
    contextLost = true;
    stopSweep();
  }

  function handleContextRestore() {
    contextLost = false;
    startNextSweep();
  }

  const resizeObserver = new ResizeObserver(resize);
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const photo = entry.target as HTMLElement;
      if (entry.isIntersecting && entry.intersectionRatio >= visibleThreshold) {
        visible.add(photo);
      } else {
        visible.delete(photo);
        if (active === photo) stopSweep();
      }
    }
    startNextSweep();
  }, { threshold: [0, visibleThreshold] });

  for (const photo of photos) {
    observer.observe(photo);
    photo.addEventListener("load", startNextSweep, true);
  }
  document.addEventListener("visibilitychange", handleVisibility);
  canvas.addEventListener("webglcontextlost", handleContextLoss);
  canvas.addEventListener("webglcontextrestored", handleContextRestore);

  return () => {
    stopSweep();
    observer.disconnect();
    resizeObserver.disconnect();
    for (const photo of photos) photo.removeEventListener("load", startNextSweep, true);
    document.removeEventListener("visibilitychange", handleVisibility);
    canvas.removeEventListener("webglcontextlost", handleContextLoss);
    canvas.removeEventListener("webglcontextrestored", handleContextRestore);
    material.dispose();
    plane.dispose();
    renderer.dispose();
  };
}
