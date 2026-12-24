import {
  CanvasTexture,
  LinearFilter,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  SRGBColorSpace,
  Vector2,
  WebGLRenderer,
} from "three";

const photoSelector = "[data-room-depth-photo]";
const touchDuration = 680;

export function mountRoomDepth(grid: HTMLElement) {
  const canvas = document.createElement("canvas");
  canvas.className = "hotel-room-depth-canvas";
  canvas.setAttribute("aria-hidden", "true");

  const context = canvas.getContext("webgl2", { alpha: true, powerPreference: "low-power" });
  if (!context) return;

  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  renderer.setClearColor(0x000000, 0);
  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.1, 10);
  camera.position.z = 4;
  const plane = new PlaneGeometry(1, 1);
  const material = new MeshBasicMaterial();
  const photoMesh = new Mesh(plane, material);
  scene.add(photoMesh);

  const photos = Array.from(grid.querySelectorAll<HTMLElement>(photoSelector));
  const viewSize = new Vector2();
  const pointer = new Vector2();
  const target = new Vector2();
  const visible = new Set<HTMLElement>();
  const played = new WeakSet<HTMLElement>();
  const touchScreen = window.matchMedia("(hover: none)");

  let active: HTMLElement | undefined;
  let photoImage: HTMLImageElement | undefined;
  let texture: CanvasTexture | undefined;
  let textureSource = "";
  let contextLost = false;
  let frame = 0;
  let lastFrame = 0;
  let touchStart: number | undefined;
  let leaving = false;

  function updateTexture() {
    if (!photoImage?.complete || !photoImage.naturalWidth) return false;

    const source = photoImage.currentSrc || photoImage.src;
    if (source !== textureSource) {
      const buffer = document.createElement("canvas");
      const scale = Math.min(1, 1024 / Math.max(photoImage.naturalWidth, photoImage.naturalHeight));
      buffer.width = Math.round(photoImage.naturalWidth * scale);
      buffer.height = Math.round(photoImage.naturalHeight * scale);
      const imageContext = buffer.getContext("2d");
      if (!imageContext) return false;
      imageContext.drawImage(photoImage, 0, 0, buffer.width, buffer.height);

      texture?.dispose();
      texture = new CanvasTexture(buffer);
      texture.colorSpace = SRGBColorSpace;
      texture.minFilter = LinearFilter;
      texture.generateMipmaps = false;
      textureSource = source;
      material.map = texture;
      material.needsUpdate = true;
      texture.needsUpdate = true;
    }
    return true;
  }

  function resize() {
    if (!active || !active.clientWidth || !active.clientHeight || !photoImage || !updateTexture() || !texture) return;
    const { clientWidth: width, clientHeight: height } = active;
    const aspect = width / height;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height, false);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    camera.getViewSize(camera.position.z, viewSize);

    const mediaAspect = photoImage.naturalWidth / photoImage.naturalHeight;
    texture.repeat.set(Math.min(1, aspect / mediaAspect), Math.min(1, mediaAspect / aspect));
    texture.offset.set((1 - texture.repeat.x) / 2, (1 - texture.repeat.y) / 2);
    requestFrame();
  }

  function clearPhoto() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastFrame = 0;
    if (active) sizeObserver.unobserve(active);
    canvas.remove();
    texture?.dispose();
    texture = undefined;
    textureSource = "";
    material.map = null;
    active = undefined;
    photoImage = undefined;
    touchStart = undefined;
    leaving = false;
    pointer.set(0, 0);
    target.set(0, 0);
  }

  function showPhoto(photo: HTMLElement) {
    if (active === photo) return true;
    const img = photo.querySelector("img");
    if (contextLost || !img?.complete || !img.naturalWidth) return false;

    clearPhoto();
    active = photo;
    photoImage = img;
    sizeObserver.observe(photo);
    resize();
    canvas.hidden = true;
    photo.append(canvas);
    return true;
  }

  function requestFrame() {
    if (!frame && active && !contextLost && !document.hidden) frame = requestAnimationFrame(render);
  }

  function render(now: number) {
    frame = 0;
    if (!active || !texture || !viewSize.x || contextLost || document.hidden) return;

    const elapsed = Math.min(lastFrame ? now - lastFrame : 16, 50);
    lastFrame = now;
    if (touchStart !== undefined) {
      const progress = MathUtils.clamp((now - touchStart) / touchDuration, 0, 1);
      if (progress === 1) {
        clearPhoto();
        revealNextPhoto();
        return;
      }
      const sweep = Math.sin(Math.PI * progress);
      pointer.set(0.53 * sweep, -0.29 * sweep);
    } else {
      pointer.lerp(target, 1 - Math.exp(-elapsed / 85));
    }

    const depth = Math.max(Math.abs(pointer.x), Math.abs(pointer.y));
    const overscan = 1 + 0.12 * depth;
    photoMesh.scale.set(viewSize.x * overscan, viewSize.y * overscan, 1);
    photoMesh.rotation.set(pointer.y * 0.065, -pointer.x * 0.075, 0);
    photoMesh.position.set(-pointer.x * viewSize.x * 0.032, pointer.y * viewSize.y * 0.032, 0);
    renderer.render(scene, camera);
    canvas.hidden = false;

    if (touchStart !== undefined || pointer.distanceToSquared(target) > 0.000006) {
      requestFrame();
    } else if (leaving) {
      clearPhoto();
      revealNextPhoto();
    } else {
      lastFrame = 0;
    }
  }

  function revealNextPhoto() {
    if (!touchScreen.matches || active || document.hidden || contextLost) return;
    for (const photo of visible) {
      if (played.has(photo) || !showPhoto(photo)) continue;
      played.add(photo);
      touchStart = performance.now();
      requestFrame();
      break;
    }
  }

  function resetPointer() {
    if (!active || touchStart !== undefined) return;
    leaving = true;
    target.set(0, 0);
    requestFrame();
  }

  function movePointer(event: PointerEvent) {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

    const card = event.target instanceof Element ? event.target.closest(".hotel-room") : null;
    const photo = card?.querySelector<HTMLElement>(photoSelector);
    if (!card || !photo || !grid.contains(card)) {
      resetPointer();
      return;
    }
    if (!showPhoto(photo)) return;

    const bounds = card.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    touchStart = undefined;
    leaving = false;
    target.set(
      MathUtils.clamp((event.clientX - bounds.left) / bounds.width * 2 - 1, -1, 1),
      MathUtils.clamp(1 - (event.clientY - bounds.top) / bounds.height * 2, -1, 1),
    );
    requestFrame();
  }

  function handleImageLoad(event: Event) {
    if (event.target === photoImage) resize();
    else revealNextPhoto();
  }

  function handleVisibility() {
    if (document.hidden) clearPhoto();
    else revealNextPhoto();
  }

  function handleContextLoss(event: Event) {
    event.preventDefault();
    contextLost = true;
    clearPhoto();
  }

  function handleContextRestore() {
    contextLost = false;
    revealNextPhoto();
  }

  const sizeObserver = new ResizeObserver(resize);
  const visibilityObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const photo = entry.target as HTMLElement;
      if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
        visible.add(photo);
      } else {
        visible.delete(photo);
        if (photo === active) clearPhoto();
      }
    }
    revealNextPhoto();
  }, { threshold: [0, 0.55] });

  for (const photo of photos) visibilityObserver.observe(photo);

  grid.addEventListener("pointermove", movePointer, { passive: true });
  grid.addEventListener("pointerleave", resetPointer);
  grid.addEventListener("load", handleImageLoad, true);
  document.addEventListener("visibilitychange", handleVisibility);
  canvas.addEventListener("webglcontextlost", handleContextLoss);
  canvas.addEventListener("webglcontextrestored", handleContextRestore);

  return () => {
    clearPhoto();
    sizeObserver.disconnect();
    visibilityObserver.disconnect();
    grid.removeEventListener("pointermove", movePointer);
    grid.removeEventListener("pointerleave", resetPointer);
    grid.removeEventListener("load", handleImageLoad, true);
    document.removeEventListener("visibilitychange", handleVisibility);
    canvas.removeEventListener("webglcontextlost", handleContextLoss);
    canvas.removeEventListener("webglcontextrestored", handleContextRestore);
    plane.dispose();
    material.dispose();
    renderer.dispose();
  };
}
