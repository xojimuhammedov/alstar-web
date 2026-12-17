// WebGL coil of the coating plant hero: a painted aluminium coil lying on its side, slowly
// turning and unrolling its painted strip. Loaded only in the browser (see HeroCoil), so
// `three` never reaches the server bundle or other pages.
import {
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  RepeatWrapping,
  RingGeometry,
  Scene,
  SRGBColorSpace,
  TextureLoader,
  Vector3,
  WebGLRenderer,
  type Material,
  type Texture,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface ScenePaint {
  hex?: string;
  image?: string;
}

export interface CoilScene {
  setPaint(paint: ScenePaint, gloss: number): void;
  dispose(): void;
}

interface Options {
  /** No turning or swaying, colour changes at once. */
  still: boolean;
  /** First frame is on screen. */
  onReady(): void;
  /** Wide layout only: where the RAL tag's leader line meets the coil, in stage pixels. */
  onAnchor(x: number, y: number, width: number): void;
}

/**
 * Wide (desktop) layout: the stage is the whole hero and the coil is placed as in the
 * design: face centre at FACE_AT of the hero, coil diameter COIL_SIZE of its height.
 */
const WIDE = '(min-width: 1101px)';
const FACE_AT = { x: 0.655, y: 0.6 };
const COIL_SIZE = 0.48;

/** Coil size in scene units: outer radius, aluminium-on-core radius, core inner radius, width. */
const R = 1;
const CORE = 0.3;
const CORE_IN = 0.25;
const W = 1.5;
/** Length of the strip lying on the floor. */
const STRIP = 2.2;
/** Size of one tile of a texture paint (wood, marble …) in scene units. */
const TILE = 1.4;
/** Turning speed of the coil, rad/s. */
const SPIN = 0.45;
const FALLBACK = '#b9bec3';

function canvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!] as const;
}

/** Face of the coil: hundreds of tightly wound, brushed aluminium layers. */
function faceTexture() {
  const size = 1024;
  const [c, g] = canvas(size, size);
  const mid = size / 2;
  const inner = (CORE / R) * mid;
  const base = g.createRadialGradient(mid, mid, inner, mid, mid, mid);
  base.addColorStop(0, '#b9bdc1');
  base.addColorStop(0.5, '#dfe2e5');
  base.addColorStop(1, '#c4c8cc');
  g.fillStyle = base;
  g.fillRect(0, 0, size, size);
  // Brushed sheen: brighter and darker sectors, as spun metal catches the light.
  const sheen = g.createConicGradient(0.6, mid, mid);
  const stops: [number, string][] = [
    [0, 'rgba(255,255,255,0.12)'],
    [0.14, 'rgba(60,64,70,0.14)'],
    [0.32, 'rgba(255,255,255,0.06)'],
    [0.5, 'rgba(255,255,255,0.14)'],
    [0.66, 'rgba(60,64,70,0.16)'],
    [0.84, 'rgba(255,255,255,0.05)'],
    [1, 'rgba(255,255,255,0.12)'],
  ];
  for (const [o, col] of stops) sheen.addColorStop(o, col);
  g.fillStyle = sheen;
  g.fillRect(0, 0, size, size);
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  // Fine rings, each layer a touch lighter or darker than the next.
  for (let r = inner; r < mid; r += 2.6) {
    const v = rand();
    g.strokeStyle = v > 0.5 ? `rgba(255,255,255,${(v - 0.5) * 0.6})` : `rgba(40,44,50,${(0.5 - v) * 0.7})`;
    g.lineWidth = 1 + rand() * 1.2;
    g.beginPath();
    g.arc(mid, mid, r, 0, Math.PI * 2);
    g.stroke();
  }
  // A few partial arcs: uneven winding, and what makes the turning visible.
  for (let i = 0; i < 40; i++) {
    const r = inner + rand() * (mid - inner);
    const a = rand() * Math.PI * 2;
    g.strokeStyle = `rgba(50,54,60,${0.06 + rand() * 0.1})`;
    g.lineWidth = 1 + rand() * 2;
    g.beginPath();
    g.arc(mid, mid, r, a, a + 0.5 + rand() * 1.6);
    g.stroke();
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Soft dark ellipse used as the contact shadow (no shadow maps needed). */
function shadowTexture() {
  const [c, g] = canvas(256, 256);
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, 'rgba(0,0,0,0.9)');
  grad.addColorStop(0.45, 'rgba(0,0,0,0.5)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  return new CanvasTexture(c);
}

/** Cylinder lying along the x axis. */
const lying = (geo: CylinderGeometry) => geo.rotateZ(Math.PI / 2);
/** Ring facing +x (side = 1) or −x (side = −1). */
const faceRing = (inner: number, outer: number, side: 1 | -1) =>
  new RingGeometry(inner, outer, 160, 1).rotateY((side * Math.PI) / 2).translate((side * W) / 2, 0, 0);

export function createCoilScene(container: HTMLElement, { still, onReady, onAnchor }: Options): CoilScene {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NeutralToneMapping;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.appendChild(renderer.domElement);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envMap = pmrem.fromScene(room, 0.03).texture;
  room.dispose();
  scene.environment = envMap;
  scene.environmentIntensity = 0.6;
  scene.environmentRotation.set(0, -0.9, 0);

  // Key from the upper left lights the face; the fill from the front right lights the
  // painted side and draws the long gloss streak along it.
  const key = new DirectionalLight('#ffffff', 0.9);
  key.position.set(-4, 6, 5);
  const fill = new DirectionalLight('#ffffff', 0.7);
  fill.position.set(3, 5, 7);
  // Placed so its mirror image lands on the top of the coil: the bright gloss band.
  const gloss = new DirectionalLight('#ffffff', 2.2);
  gloss.position.set(4, 5, 0.3);
  scene.add(key, fill, gloss, new HemisphereLight('#dfe6ee', '#1b1d20', 0.3));

  const textures: Texture[] = [];
  const keep = <T extends Texture>(t: T) => (textures.push(t), t);

  // ---- Materials ----
  // Weak environment reflection keeps RAL colours true; the clear coat adds the sharp
  // highlights of a painted, glossy coil.
  const paint = new MeshPhysicalMaterial({ color: FALLBACK, metalness: 0.05, roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 0.25, specularIntensity: 0.6 });
  const stripPaint = paint.clone();
  const alu = new MeshStandardMaterial({ map: keep(faceTexture()), metalness: 0.5, roughness: 0.28, side: DoubleSide });
  const card = new MeshStandardMaterial({ color: '#9a6a3e', roughness: 0.85 });
  const cardIn = new MeshStandardMaterial({ color: '#5a3c22', roughness: 0.95, side: DoubleSide });
  const shadow = new MeshBasicMaterial({ map: keep(shadowTexture()), transparent: true, depthWrite: false, opacity: 0.85 });
  const materials: Material[] = [paint, stripPaint, alu, card, cardIn, shadow];

  // ---- Coil ----
  const world = new Group();
  scene.add(world);
  const coil = new Group();
  coil.position.set(0, R, 0);
  const turning = new Group();
  coil.add(turning);
  turning.add(
    new Mesh(lying(new CylinderGeometry(R, R, W, 160, 1, true)), paint),
    new Mesh(faceRing(CORE, R - 0.012, 1), alu),
    new Mesh(faceRing(CORE, R - 0.012, -1), alu),
    // The painted outer layer shows as a thin coloured rim on each face.
    new Mesh(faceRing(R - 0.012, R, 1), paint),
    new Mesh(faceRing(R - 0.012, R, -1), paint),
    new Mesh(faceRing(CORE_IN, CORE, 1), card),
    new Mesh(faceRing(CORE_IN, CORE, -1), card),
    new Mesh(lying(new CylinderGeometry(CORE_IN, CORE_IN, W + 0.002, 64, 1, true)), cardIn),
  );
  world.add(coil);

  // Strip leaving the bottom of the coil and lying flat towards the viewer.
  const strip = new Mesh(new PlaneGeometry(W, STRIP).rotateX(-Math.PI / 2).translate(0, 0.004, STRIP / 2), stripPaint);
  world.add(strip);

  const contact = new Mesh(new PlaneGeometry(W * 1.7, 1.5).rotateX(-Math.PI / 2).translate(0, 0.002, 0.05), shadow);
  contact.renderOrder = -1;
  world.add(contact);

  // ---- Camera: front left, so the face and the unrolled strip both show ----
  const camera = new PerspectiveCamera(24, 1, 0.1, 60);
  const boxTarget = new Vector3(0.2, 0.85, 0.7);
  const coilCentre = new Vector3(0, R, 0);
  const faceCentre = new Vector3(-W / 2, R, 0);
  const probe = new Vector3();
  let wide = false;
  const frame = () => {
    const { clientWidth: w, clientHeight: h } = container;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.clearViewOffset();
    wide = window.matchMedia(WIDE).matches;
    if (wide) {
      // Nearly level view, as in the design: the body's top edge runs almost flat.
      // On narrower desktops the hero is relatively taller: keep the coil to the design's
      // share of the width so it never reaches the headline.
      const size = Math.min(COIL_SIZE, (0.23 * w) / h);
      const d = R / (size * Math.tan((camera.fov * Math.PI) / 360));
      camera.position.copy(new Vector3(-0.7, 0.17, 0.7).normalize().multiplyScalar(d).add(coilCentre));
      camera.lookAt(coilCentre);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      // Shift the picture so the face centre lands where the design has it.
      probe.copy(faceCentre).project(camera);
      const px = ((probe.x + 1) / 2) * w;
      const py = ((1 - probe.y) / 2) * h;
      camera.setViewOffset(w, h, px - FACE_AT.x * w, py - FACE_AT.y * h, w, h);
    } else {
      camera.position.copy(new Vector3(-0.66, 0.32, 0.68).normalize().multiplyScalar(8.4).add(boxTarget));
      camera.lookAt(boxTarget);
    }
    camera.updateProjectionMatrix();
  };
  frame();

  // Top of the far end of the coil: where the tag's leader line starts.
  const anchor = new Vector3();
  let lastAnchor = '';
  const reportAnchor = () => {
    if (!wide) return;
    anchor.set(W / 2 - 0.05, 2 * R - 0.02, 0).applyMatrix4(world.matrixWorld).project(camera);
    const { clientWidth: w, clientHeight: h } = container;
    const x = Math.round(((anchor.x + 1) / 2) * w);
    const y = Math.round(((1 - anchor.y) / 2) * h);
    const key = `${x},${y},${w}`;
    if (key === lastAnchor) return;
    lastAnchor = key;
    onAnchor(x, y, w);
  };

  // ---- Paint ----
  const loader = new TextureLoader();
  const targetColour = new Color(FALLBACK);
  let paintMap: Texture | null = null;
  let paintKey = '';
  let dirty = true;
  const snapColour = () => {
    paint.color.copy(targetColour);
    stripPaint.color.copy(targetColour);
  };
  const setMap = (map: Texture | null) => {
    paint.map = map;
    stripPaint.map?.dispose();
    stripPaint.map = map ? map.clone() : null;
    stripPaint.map?.repeat.set(W / TILE, STRIP / TILE);
    paint.needsUpdate = stripPaint.needsUpdate = true;
  };

  const setPaint = (p: ScenePaint, gloss: number) => {
    const shine = Math.min(1, Math.max(0, gloss / 90));
    for (const m of [paint, stripPaint]) {
      m.roughness = 0.6 - shine * 0.4;
      m.clearcoat = 0.25 + shine * 0.75;
      m.clearcoatRoughness = 0.3 - shine * 0.26;
    }
    const next = p.image ?? p.hex ?? FALLBACK;
    dirty = true;
    if (next === paintKey) return;
    paintKey = next;
    if (p.image) {
      const url = p.image;
      loader.load(
        url,
        (t) => {
          if (paintKey !== url) return t.dispose();
          t.colorSpace = SRGBColorSpace;
          t.wrapS = t.wrapT = RepeatWrapping;
          t.anisotropy = 8;
          t.repeat.set((2 * Math.PI * R) / TILE, W / TILE);
          paintMap?.dispose();
          paintMap = t;
          setMap(t);
          targetColour.set('#ffffff');
          if (still) snapColour();
          dirty = true;
          wake();
        },
        undefined,
        () => {
          // Picture not reachable (e.g. no CORS on the API host): plain silver instead.
          if (paintKey !== url) return;
          targetColour.set(FALLBACK);
          if (still) snapColour();
          dirty = true;
          wake();
        },
      );
    } else {
      if (paintMap) {
        paintMap.dispose();
        paintMap = null;
        setMap(null);
      }
      targetColour.set(next);
      if (still) snapColour();
    }
  };

  // ---- Loop: runs only while the coil is visible and the tab is shown ----
  let raf = 0;
  let visible = true;
  let prev = performance.now();
  let started = false;
  const tick = (now: number) => {
    raf = 0;
    const real = Math.min(0.25, (now - prev) / 1000);
    const dt = Math.min(0.05, real);
    prev = now;
    const colourMoving = !paint.color.equals(targetColour);
    if (colourMoving) {
      paint.color.lerp(targetColour, 1 - Math.exp(-real * 6));
      const c = paint.color;
      if (Math.abs(c.r - targetColour.r) + Math.abs(c.g - targetColour.g) + Math.abs(c.b - targetColour.b) < 0.003) c.copy(targetColour);
      stripPaint.color.copy(c);
    }
    if (!still) {
      turning.rotation.x -= dt * SPIN;
      // The strip moves out with the turning coil (seen on texture paints).
      if (stripPaint.map) stripPaint.map.offset.y += (dt * SPIN * R * stripPaint.map.repeat.y) / STRIP;
      world.rotation.y = Math.sin((now / 1000) * 0.22) * 0.06;
    }
    if (!still || dirty || colourMoving) {
      world.updateMatrixWorld();
      renderer.render(scene, camera);
      reportAnchor();
      dirty = false;
      if (!started) {
        started = true;
        onReady();
      }
    }
    if (visible && !document.hidden && (!still || colourMoving)) raf = requestAnimationFrame(tick);
  };
  function wake() {
    if (!raf && visible && !document.hidden) {
      prev = performance.now();
      raf = requestAnimationFrame(tick);
    }
  }

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) wake();
  });
  io.observe(container);
  const onVisibility = () => wake();
  document.addEventListener('visibilitychange', onVisibility);
  const ro = new ResizeObserver(() => {
    frame();
    lastAnchor = '';
    dirty = true;
    wake();
  });
  ro.observe(container);
  wake();

  return {
    setPaint(p, gloss) {
      setPaint(p, gloss);
      wake();
    },
    dispose() {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      paintKey = '\0';
      scene.traverse((o) => {
        if (o instanceof Mesh) o.geometry.dispose();
      });
      paintMap?.dispose();
      stripPaint.map?.dispose();
      for (const t of textures) t.dispose();
      for (const m of materials) m.dispose();
      envMap.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
