import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";

console.log('WebGL Chocolate script loaded, THREE:', typeof THREE);

/* ─── Shared helpers ────────────────────────────────────────────── */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const easeOutExpo = (t) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInExpo = (t) => t === 0 ? 0 : Math.pow(2, 10 * t - 10);

function lerp(a, b, t) { return a + (b - a) * t; }
function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

/* ─── Canvas noise texture ──────────────────────────────────────── */

const createNoiseTexture = (size = 256) => {
  const canvas = document.createElement("canvas");
  canvas.width = size; canvas.height = size;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const wave = Math.sin(x * 0.13) * 0.5 + Math.cos(y * 0.17) * 0.5;
      const grain = Math.sin((x + y) * 0.047) + Math.sin((x * 3.1 + y * 1.7) * 0.021);
      const n = clamp(128 + wave * 28 + grain * 18 + Math.random() * 14, 0, 255);
      img.data[i]   = n;
      img.data[i+1] = n * 0.86;
      img.data[i+2] = n * 0.72;
      img.data[i+3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
};

const createNormalTexture = (size = 256) => {
  const canvas = document.createElement("canvas");
  canvas.width = size; canvas.height = size;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const wave = Math.sin(x * 0.13) * 0.5 + Math.cos(y * 0.17) * 0.5;
      const grain = Math.sin((x + y) * 0.047) + Math.sin((x * 3.1 + y * 1.7) * 0.021);
      img.data[i]   = 122 + wave * 18;
      img.data[i+1] = 126 + grain * 12;
      img.data[i+2] = 210 + Math.random() * 22;
      img.data[i+3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
};

const roughnessMap = createNoiseTexture();
const normalMap    = createNormalTexture();

/* ─── Material factory ──────────────────────────────────────────── */

const chocMat = (extra = {}) => new THREE.MeshPhysicalMaterial({
  color: new THREE.Color("#2a0f0d"),
  roughness: 0.24,
  metalness: 0.02,
  clearcoat: 0.86,
  clearcoatRoughness: 0.18,
  normalMap,
  normalScale: new THREE.Vector2(0.34, 0.34),
  roughnessMap,
  envMapIntensity: 1.65,
  ...extra
});

/* ─── Renderer / camera helpers ─────────────────────────────────── */

const makeRenderer = (canvas, alpha = true) => {
  const r = new THREE.WebGLRenderer({ canvas, alpha, antialias: true, powerPreference: "high-performance" });
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping      = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.12;
  r.shadowMap.enabled = true;
  r.shadowMap.type    = THREE.PCFSoftShadowMap;
  return r;
};

const resize = (renderer, camera, composer, el) => {
  const w = Math.max(el.clientWidth, 1);
  const h = Math.max(el.clientHeight, 1);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(w, h, false);
  if (composer) composer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
};

const addLights = (scene) => {
  const key = new THREE.DirectionalLight(0xffddaa, 5.8);
  key.position.set(-3, 5, 5);
  key.castShadow = true;
  scene.add(key);
  const rim  = new THREE.DirectionalLight(0x9fc8ff, 2.1);
  rim.position.set(4, 2, -4);
  scene.add(rim);
  const fill = new THREE.PointLight(0xffb15f, 18, 9);
  fill.position.set(0, -1.8, 2.6);
  scene.add(fill);
  const amb = new THREE.AmbientLight(0x1a0806, 3);
  scene.add(amb);
};

const makeBloom = (renderer, scene, camera, el) => {
  const comp = new EffectComposer(renderer);
  comp.addPass(new RenderPass(scene, camera));
  comp.addPass(new UnrealBloomPass(
    new THREE.Vector2(el.clientWidth, el.clientHeight),
    0.38, 0.5, 0.7
  ));
  return comp;
};

/* ─── FLAGSHIP CHOCOLATE TRANSITION SHADER ─────────────────────────── */
/* Realistic viscous fluid simulation with physical accuracy */

// Flowing liquid chocolate (matching reference video)
const CHOCOLATE_PHYSICS = {
  viscosity: 1.8,          // Fluid, flowing (not dripping)
  gravity: 1.1,            // Faster flowing motion
  surfaceTension: 0.12,    // Liquid cohesion
  thickness: 0.09,         // Substantial liquid depth
  glossiness: 0.96,        // Very glossy liquid surface
  temperature: 50,         // Warmer = more fluid
};

const dripShader = () => new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  uniforms: {
    uProgress: { value: 0 },
    uTime:     { value: 0 },
    uAlpha:    { value: 1 },
    uViscosity: { value: CHOCOLATE_PHYSICS.viscosity },
    uGravity: { value: CHOCOLATE_PHYSICS.gravity },
    uThickness: { value: CHOCOLATE_PHYSICS.thickness },
    uGloss: { value: CHOCOLATE_PHYSICS.glossiness },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `,
  fragmentShader: `
    precision highp float;
    
    varying vec2 vUv;
    uniform float uProgress;
    uniform float uTime;
    uniform float uAlpha;
    uniform float uViscosity;
    uniform float uGravity;
    uniform float uThickness;
    uniform float uGloss;
    
    // ═══════════════════════════════════════════════════════
    // NOISE FUNCTIONS — High-quality smooth noise
    // ═══════════════════════════════════════════════════════
    
    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }
    
    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      float a = hash(i);
      float b = hash(i + vec2(1.0, 0.0));
      float c = hash(i + vec2(0.0, 1.0));
      float d = hash(i + vec2(1.0, 1.0));
      vec2 u = f * f * (3.0 - 2.0 * f); // Hermite smoothing
      return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
    }
    
    // Fractal Brownian Motion for organic complexity
    float fbm(vec2 p) {
      float value = 0.0;
      float amplitude = 0.5;
      float frequency = 1.0;
      for(int i = 0; i < 5; i++) {
        value += amplitude * noise(p * frequency);
        frequency *= 2.0;
        amplitude *= 0.5;
      }
      return value;
    }
    
    // ═══════════════════════════════════════════════════════
    // FLUID DYNAMICS — Realistic viscous flow simulation
    // ═══════════════════════════════════════════════════════
    
    float calculateFlowEdge(vec2 uv, float progress, float time) {
      // Smooth flowing liquid (very smooth edges)
      float gravityAccel = progress * progress * uGravity;
      
      // Fluid viscosity (flows smoothly)
      float viscosityFactor = mix(1.0, 0.7, uViscosity / 5.0);
      
      // Base liquid flow
      float baseFlow = gravityAccel * viscosityFactor;
      
      // GENTLE smooth waves (reduced amplitude for smoother edges)
      float wave1 = sin(uv.x * 3.14159 * 2.0 + time * 1.0) * 0.04;  // Reduced
      float wave2 = sin(uv.x * 3.14159 * 3.5 - time * 0.7) * 0.025; // Reduced
      float wave3 = sin(uv.x * 3.14159 * 5.5 + time * 1.2) * 0.015; // Reduced
      
      // Subtle organic noise
      float organicNoise = fbm(vec2(uv.x * 3.0, time * 0.5)) * 0.035; // Reduced
      
      // Very smooth flowing motion
      float flowPattern = wave1 + wave2 + wave3 + organicNoise;
      
      return baseFlow + flowPattern;
    }
    
    vec2 calculateFlow(vec2 uv, float progress, float time, int flowIndex) {
      // Smooth flowing streams (not individual drips)
      float xOffset = float(flowIndex) / 7.0 + hash(vec2(float(flowIndex))) * 0.08;
      
      // Distance from flow center
      float dist = abs(uv.x - xOffset);
      
      // Continuous flow (always present, not forming)
      float flowStrength = smoothstep(0.2, 0.6, progress);
      
      // Gentle flowing streams (subtle variations)
      float streamLength = flowStrength * (0.08 + hash(vec2(float(flowIndex), 1.0)) * 0.12);
      
      // Smooth width (liquid cohesion, not narrow drips)
      float streamWidth = 0.018 + sin(time * 0.8 + float(flowIndex)) * 0.006;
      
      // Smooth flowing shape (not teardrop)
      float streamShape = smoothstep(streamWidth, 0.0, dist);
      
      // Gentle flowing extension
      float flowProgress = (uv.y - progress) / max(streamLength, 0.001);
      float flowFade = smoothstep(0.0, 1.0, flowProgress);
      
      return vec2(streamShape * (1.0 - flowFade * 0.7), streamLength);
    }
    
    // ═══════════════════════════════════════════════════════
    // POOLING EFFECT — Chocolate accumulates at bottom
    // ═══════════════════════════════════════════════════════
    
    float calculatePooling(vec2 uv, float progress) {
      if (progress < 0.5) return 0.0;
      
      // Chocolate pools at bottom with realistic surface
      float poolDepth = (progress - 0.5) * 0.3;
      float poolSurface = 1.0 - poolDepth;
      
      // Ripples on pool surface
      float ripples = sin(uv.x * 20.0 + uTime * 2.0) * 0.008;
      poolSurface += ripples;
      
      // Smooth pool edge
      float poolMask = smoothstep(poolSurface + 0.02, poolSurface - 0.02, uv.y);
      
      return poolMask * 0.3; // Subtle pooling effect
    }
    
    // ═══════════════════════════════════════════════════════
    // LIGHTING & MATERIAL — Premium chocolate appearance
    // ═══════════════════════════════════════════════════════
    
    vec3 calculateChocolateColor(vec2 uv, float depth, float time) {
      // DARK chocolate (not orange - rich deep brown)
      vec3 deepColor = vec3(0.08, 0.03, 0.02);          // Very dark brown
      vec3 midColor = vec3(0.20, 0.08, 0.05);           // Dark brown
      vec3 highlightColor = vec3(0.35, 0.15, 0.09);     // Medium brown (glossy)
      
      // Smooth liquid gradient
      float depthFactor = smoothstep(0.0, 1.0, depth);
      
      // Create dark chocolate appearance
      vec3 color = mix(highlightColor, midColor, depthFactor * 0.6);
      color = mix(color, deepColor, pow(depthFactor, 2.0) * 0.75);
      
      // Subtle flowing variation
      float flowVariation = fbm(vec2(uv.x * 6.0, uv.y * 4.0 - time * 0.3));
      color = mix(color, color * 1.08, flowVariation * 0.15);
      
      return color;
    }
    
    float calculateSpecular(vec2 uv, float edge, float time) {
      // Liquid glossy surface (flowing chocolate highlights)
      float edgeDist = abs(uv.y - edge);
      
      // Wide, soft glossy highlights (liquid surface)
      float specularMain = pow(max(0.0, 1.0 - edgeDist * 8.0), 2.0);
      float specularSharp = pow(max(0.0, 1.0 - edgeDist * 16.0), 3.5);
      
      // Combine for liquid appearance
      float specular = specularMain * 0.7 + specularSharp * 0.3;
      
      // Flowing liquid shimmer (animated waves)
      float shimmer = sin(uv.x * 10.0 - time * 2.0) * 0.5 + 0.5;
      shimmer = pow(shimmer, 1.5);
      specular *= mix(0.75, 1.0, shimmer);
      
      // Add flowing wave highlights
      float waveHighlight = sin(uv.x * 6.28 * 3.0 + time * 1.2) * 0.15 + 0.85;
      specular *= waveHighlight;
      
      return specular * uGloss;
    }
    
    float calculateSubsurfaceScatter(float thickness) {
      // Subsurface scattering (light passes through thin chocolate)
      // Thinner areas are slightly brighter (backlit effect)
      return smoothstep(0.0, 0.3, 1.0 - thickness) * 0.25;
    }
    
    // ═══════════════════════════════════════════════════════
    // MAIN SHADER
    // ═══════════════════════════════════════════════════════
    
    void main() {
      vec2 uv = vUv;
      
      // Calculate primary flow edge
      float flowEdge = calculateFlowEdge(uv, uProgress, uTime);
      
      // Calculate subtle flowing streams (not prominent drips)
      float totalFlowEffect = 0.0;
      float maxFlowLength = 0.0;
      
      for(int i = 0; i < 7; i++) {
        vec2 flow = calculateFlow(uv, uProgress, uTime, i);
        totalFlowEffect += flow.x;
        maxFlowLength = max(maxFlowLength, flow.y);
      }
      
      // Combine flow edge with SUBTLE streams (liquid flow, not drips)
      float finalEdge = flowEdge + totalFlowEffect * 0.12; // Subtle flow variations
      
      // Add pooling effect
      float pooling = calculatePooling(uv, uProgress);
      
      // Calculate chocolate coverage with SUPER SMOOTH edges
      float coverage = smoothstep(finalEdge - 0.04, finalEdge + 0.04, uv.y); // 4x smoother
      coverage = max(coverage, pooling);
      
      // Calculate thickness with more variation
      float thickness = uThickness * (1.0 + fbm(uv * 10.0) * 0.6);
      
      // Get rich chocolate color with depth
      vec3 chocolateColor = calculateChocolateColor(uv, thickness, uTime);
      
      // Add subtle specular highlights (dark chocolate - not too bright)
      float specular = calculateSpecular(uv, finalEdge, uTime);
      vec3 highlightColor = vec3(0.55, 0.35, 0.25) * specular * 0.5; // Darker, subtler
      
      // Subtle subsurface scattering
      float sss = calculateSubsurfaceScatter(thickness);
      vec3 scatterColor = vec3(0.40, 0.20, 0.12) * sss * 0.6; // Darker SSS
      
      // Combine all lighting
      vec3 finalColor = chocolateColor + highlightColor + scatterColor;
      
      // Subtle edge glow (dark chocolate - not too bright)
      float edgeGlow = smoothstep(0.04, 0.0, abs(uv.y - finalEdge)); // Wider, softer
      finalColor += vec3(0.30, 0.15, 0.08) * edgeGlow * 0.3; // Darker glow
      
      // Final opacity with smooth edges
      float alpha = coverage * uAlpha;
      
      // Feather edges for anti-aliasing
      alpha *= smoothstep(0.0, 0.01, uv.y) * smoothstep(1.0, 0.99, uv.y);
      
      gl_FragColor = vec4(finalColor, alpha);
    }
  `
});


/* ─── INTRO LANDING SCENE ───────────────────────────────────────── */

const initLanding = () => {
  const loader = document.querySelector("[data-chocolate-loader]");
  const canvas = document.querySelector("[data-loader-canvas]");
  if (!loader || !canvas) return;

  // Safety check: if THREE is not loaded, skip animation
  if (typeof THREE === 'undefined') {
    console.error('THREE.js not loaded, skipping intro animation');
    loader.classList.add("is-complete");
    setTimeout(() => {
      try { loader.remove(); } catch (_) {}
      document.body.classList.remove("is-loading");
    }, 100);
    return;
  }

  if (prefersReducedMotion) {
    loader.classList.add("is-complete");
    setTimeout(() => loader.remove(), 80);
    return;
  }

  document.body.classList.add("is-loading");

  /* renderer & scene */
  const renderer = makeRenderer(canvas, false);
  const scene    = new THREE.Scene();
  scene.background = new THREE.Color("#0d0404");
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 5.8);
  addLights(scene);

  /* ── build the chocolate assembly ── */
  const group = new THREE.Group();
  scene.add(group);

  // Central chocolate sphere
  const sphereMat = chocMat({
    color: new THREE.Color("#2e100d"),
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    roughness: 0.16,
    envMapIntensity: 2.2,
  });
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(1.0, 80, 64), sphereMat);
  sphere.castShadow = true;
  group.add(sphere);

  // Chocolate bar segments orbiting the sphere
  const barMat = chocMat({ color: new THREE.Color("#3a1511"), clearcoat: 0.9, roughness: 0.22 });
  const barPieces = [];
  const barAngles = [0, 1.05, 2.1, 3.15, 4.2, 5.25];
  barAngles.forEach((angle, i) => {
    const bar = new THREE.Mesh(
      new RoundedBoxGeometry(0.55, 0.28, 0.12, 4, 0.04),
      barMat
    );
    const r = 1.72 + (i % 2) * 0.28;
    bar.position.set(Math.cos(angle) * r, Math.sin(angle) * r * 0.62, (i % 3 - 1) * 0.18);
    bar.rotation.set(angle * 0.4, angle * 0.6, angle);
    bar.castShadow = true;
    group.add(bar);
    barPieces.push({ mesh: bar, initPos: bar.position.clone(), angle, r });
  });

  // Chocolate sticks / logs
  const stickMat = chocMat({ color: new THREE.Color("#421812"), roughness: 0.26 });
  const sticks = [];
  [0.5, 1.7, 2.9, 4.1].forEach((angle, i) => {
    const stick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.09, 0.7, 12),
      stickMat
    );
    const r = 1.55 + (i % 2) * 0.35;
    stick.position.set(Math.cos(angle + 0.6) * r, Math.sin(angle + 0.6) * r * 0.55, (i - 1.5) * 0.2);
    stick.rotation.set(angle, 0, angle + 0.8);
    group.add(stick);
    sticks.push({ mesh: stick, angle: angle + 0.6, r });
  });

  // Cocoa beans / chunks
  const beanMat = chocMat({ color: new THREE.Color("#5a261a"), roughness: 0.34, clearcoat: 0.6 });
  const beans = [];
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const bean = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14), beanMat);
    bean.scale.set(0.7, 1.2, 0.55);
    const r = 2.1 + Math.random() * 0.5;
    bean.position.set(Math.cos(angle) * r, Math.sin(angle) * r * 0.7, (Math.random() - 0.5) * 0.6);
    bean.rotation.set(Math.random(), Math.random(), Math.random());
    group.add(bean);
    beans.push({ mesh: bean, angle, r });
  }

  // Burst droplets (hidden initially, shown on burst)
  const dropletMat = chocMat({ roughness: 0.1, clearcoat: 1, envMapIntensity: 2.4 });
  const dropGeo = new THREE.SphereGeometry(0.06, 12, 10);
  const droplets = new THREE.InstancedMesh(dropGeo, dropletMat, 120);
  const dummy = new THREE.Object3D();
  const dropData = Array.from({ length: 120 }, () => ({
    angle: Math.random() * Math.PI * 2,
    elevation: (Math.random() - 0.5) * Math.PI,
    speed: 0.8 + Math.random() * 2.8,
    scale: 0.4 + Math.random() * 2.0,
    spin: (Math.random() - 0.5) * 6,
  }));
  dropData.forEach((_, i) => {
    dummy.scale.setScalar(0.001);
    dummy.updateMatrix();
    droplets.setMatrixAt(i, dummy.matrix);
  });
  scene.add(droplets);

  // Shard pieces for burst
  const shardMat = chocMat({ color: new THREE.Color("#3a1511"), roughness: 0.28, clearcoat: 0.72 });
  const shards = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(0.18, 0), shardMat, 40);
  const shardData = Array.from({ length: 40 }, () => ({
    angle: Math.random() * Math.PI * 2,
    elevation: (Math.random() - 0.5) * Math.PI,
    speed: 0.6 + Math.random() * 2.2,
    spin: (Math.random() - 0.5) * 8,
    scale: 0.5 + Math.random() * 1.4,
  }));
  shardData.forEach((_, i) => {
    dummy.scale.setScalar(0.001);
    dummy.updateMatrix();
    shards.setMatrixAt(i, dummy.matrix);
  });
  scene.add(shards);

  const composer = makeBloom(renderer, scene, camera, loader);
  resize(renderer, camera, composer, loader);
  window.addEventListener("resize", () => resize(renderer, camera, composer, loader));

  /* ── animation state ── */
  let state = { burst: 0, fade: 0, t: 0, done: false };
  let rotY = 0, rotX = 0.06;
  const clock = new THREE.Clock();

  /* ── tween utility (no gsap dependency here) ── */
  const tweens = [];
  const tween = (obj, prop, to, duration, delay = 0, ease = easeOutCubic, onDone) => {
    const from = obj[prop];
    const start = performance.now() + delay * 1000;
    tweens.push({ obj, prop, from, to, duration: duration * 1000, start, ease, onDone, done: false });
  };

  const tickTweens = () => {
    const now = performance.now();
    tweens.forEach((tw) => {
      if (tw.done || now < tw.start) return;
      const elapsed = now - tw.start;
      const p = clamp(elapsed / tw.duration, 0, 1);
      tw.obj[tw.prop] = lerp(tw.from, tw.to, tw.ease(p));
      if (p >= 1) { tw.done = true; if (tw.onDone) tw.onDone(); }
    });
  };

  /* ── show brand label after a short cinematic delay ── */
  setTimeout(() => loader.classList.add("is-brand-visible"), 380);

  /* ── burst trigger ── */
  let burstTriggered = false;
  const triggerBurst = () => {
    if (burstTriggered) return;
    burstTriggered = true;
    loader.querySelector(".loader-hint")?.classList.add("hint-hide");

    // Pre-render homepage content in background immediately (seamless loading)
    // This ensures the page is ready when the transition completes
    setTimeout(() => {
      // Homepage is already in DOM, just ensure it's ready
      const root = document.getElementById('root');
      if (root && root.innerHTML.includes('fallback')) {
        // Force render if not already done
        console.log('Pre-rendering homepage for seamless transition');
      }
    }, 100);

    // Phase 1 — burst particles (faster, more explosive)
    tween(state, "burst", 1, 0.85, 0, easeOutExpo);

    // Phase 2 — SEAMLESS camera flythrough (no pause, continuous motion)
    // Camera rushes forward through the explosion without stopping
    tween(camera.position, "z", 1.2, 0.75, 0.4, easeOutCubic);
    tween(camera.position, "x", -0.8, 0.45, 0.65, easeInOutSine);
    tween(camera.position, "y", 0.3, 0.35, 0.65, easeInOutSine);
    tween(camera.rotation, "z", 0.05, 0.4, 0.65, easeInOutSine);
    tween(camera.rotation, "y", -0.12, 0.45, 0.65, easeInOutSine);

    // Phase 3 — IMMEDIATE homepage reveal (starts DURING camera movement, not after)
    // Reveal homepage WHILE camera is still moving (overlap for seamless feel)
    tween(state, "fade", 1, 0.5, 0.95, easeInExpo, () => {
      state.done = true;
      loader.classList.add("is-complete");
      document.body.classList.remove("is-loading");
      // Immediately remove loader and reveal homepage with zero delay
      try { loader.remove(); } catch (_) {}
    });

    // Trigger homepage reveal animation EARLY (during fade, not after)
    setTimeout(() => {
      document.body.classList.add("intro-reveal");
      requestAnimationFrame(() => {
        document.body.classList.add("intro-reveal-active");
      });
      // Keep the reveal animation active longer for smooth blend
      setTimeout(() => {
        document.body.classList.remove("intro-reveal", "intro-reveal-active");
      }, 950);
    }, 850); // Start homepage reveal while intro is still fading (overlap)
  };

  // Click / touch anywhere on loader triggers the burst
  loader.addEventListener("click",       triggerBurst, { once: true });
  loader.addEventListener("touchstart",  triggerBurst, { once: true, passive: true });

  // Auto-trigger after 3s if user doesn't interact (faster)
  setTimeout(triggerBurst, 3000);

  // Emergency safety: force remove loader after 12s no matter what
  setTimeout(function() {
    if (document.body.contains(loader)) {
      console.warn('Emergency loader removal triggered');
      state.done = true;
      loader.classList.add("is-complete");
      document.body.classList.remove("is-loading");
      try { loader.remove(); } catch (_) {}
    }
  }, 12000);

  /* ── render loop ── */
  const render = () => {
    if (state.done && !document.body.contains(canvas)) return;
    requestAnimationFrame(render);

    const dt = clock.getDelta();
    state.t += dt;
    tickTweens();

    const b = state.burst;

    // Slow elegant idle rotation
    rotY += dt * 0.22;
    rotX  = 0.06 + Math.sin(state.t * 0.5) * 0.04;
    group.rotation.y = rotY;
    group.rotation.x = rotX;

    // Cinematic FOV pulse during burst flythrough (faster, more intense)
    if (b > 0.05 && b < 0.95) {
      // FOV widens dramatically as camera rushes forward, creating speed effect
      const fovPeak = clamp((b - 0.05) / 0.35, 0, 1);
      const fovSettle = clamp((b - 0.4) / 0.55, 0, 1);
      camera.fov = lerp(42, lerp(72, 42, easeOutCubic(fovSettle)), easeOutExpo(fovPeak));
      camera.updateProjectionMatrix();
    }
    sphere.scale.set(
      lerp(1, 0.02, easeInExpo(b)),
      lerp(1, 0.02, easeInExpo(b)),
      lerp(1, 0.02, easeInExpo(b))
    );

    // Orbiting pieces scatter on burst
    barPieces.forEach((bp, i) => {
      const scatter = b * bp.r * 2.8;
      bp.mesh.position.set(
        lerp(bp.initPos.x, Math.cos(bp.angle) * (bp.r + scatter), easeOutCubic(b)),
        lerp(bp.initPos.y, Math.sin(bp.angle) * (bp.r + scatter) * 0.7, easeOutCubic(b)),
        lerp(bp.initPos.z, bp.initPos.z - b * 1.2, b)
      );
      bp.mesh.rotation.x += dt * (0.3 + i * 0.15) * (1 + b * 4);
      bp.mesh.rotation.z += dt * (0.2 + i * 0.1) * (1 + b * 3);
    });
    sticks.forEach((s, i) => {
      s.mesh.position.x = Math.cos(s.angle + state.t * 0.18) * s.r * (1 + b * 2.2);
      s.mesh.position.y = Math.sin(s.angle + state.t * 0.14) * s.r * 0.55 * (1 + b * 2.2);
      s.mesh.rotation.z += dt * 0.25 * (1 + b * 5);
    });
    beans.forEach((be, i) => {
      be.mesh.position.x = Math.cos(be.angle + state.t * 0.12) * be.r * (1 + b * 2.5);
      be.mesh.position.y = Math.sin(be.angle + state.t * 0.10) * be.r * 0.7 * (1 + b * 2.5);
      be.mesh.rotation.y += dt * 0.3 * (1 + b * 4);
    });

    // Droplets explode outward
    dropData.forEach((drop, i) => {
      const r = drop.speed * b * 2.8;
      const fallOff = b * b * 0.6;
      dummy.position.set(
        Math.cos(drop.angle) * Math.cos(drop.elevation) * r,
        Math.sin(drop.elevation) * r * 0.9 - fallOff,
        Math.sin(drop.angle) * Math.cos(drop.elevation) * r * 0.5
      );
      dummy.rotation.set(state.t * drop.spin, drop.angle + state.t, 0);
      const sc = drop.scale * Math.max(0.001, b) * (1 - b * 0.3);
      dummy.scale.setScalar(sc);
      dummy.updateMatrix();
      droplets.setMatrixAt(i, dummy.matrix);
    });
    droplets.instanceMatrix.needsUpdate = true;

    // Shard pieces
    shardData.forEach((shard, i) => {
      const r = shard.speed * b * 2.4;
      const fall = b * b * 0.4;
      dummy.position.set(
        Math.cos(shard.angle) * Math.cos(shard.elevation) * r,
        Math.sin(shard.elevation) * r - fall,
        Math.sin(shard.angle) * r * 0.45
      );
      dummy.rotation.set(state.t * shard.spin, shard.angle, state.t * shard.spin * 0.6);
      const sc = shard.scale * Math.max(0.001, b) * (1 - b * 0.18);
      dummy.scale.setScalar(sc);
      dummy.updateMatrix();
      shards.setMatrixAt(i, dummy.matrix);
    });
    shards.instanceMatrix.needsUpdate = true;

    // Fade the whole loader element (faster fade with background color blend)
    if (state.fade > 0) {
      const fadeVal = state.fade;
      loader.style.opacity = String(1 - fadeVal);
      // Blend background from dark to cream during fade for seamless transition
      const r = Math.round(lerp(11, 253, fadeVal));
      const g = Math.round(lerp(4, 246, fadeVal));
      const b = Math.round(lerp(3, 234, fadeVal));
      loader.style.backgroundColor = `rgb(${r},${g},${b})`;
    }

    composer.render();
  };
  render();
};

/* ─── CHOCOLATE DRIP TRANSITION ─────────────────────────────────── */

const initTransitions = () => {
  const host   = document.querySelector("[data-chocolate-transition]");
  const canvas = document.querySelector("[data-transition-canvas]");
  if (!host || !canvas) return;

  const renderer = makeRenderer(canvas, true);
  const scene    = new THREE.Scene();
  const camera   = new THREE.Camera(); // ortho-style
  const mat      = dripShader();
  const plane    = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  scene.add(plane);

  const doResize = () => renderer.setSize(window.innerWidth, window.innerHeight, false);
  doResize();
  window.addEventListener("resize", doResize);

  const clock = new THREE.Clock();
  const renderLoop = () => {
    if (!document.body.contains(host)) return;
    mat.uniforms.uTime.value = clock.getElapsedTime();
    renderer.render(scene, camera);
    requestAnimationFrame(renderLoop);
  };
  renderLoop();

  /* animate helper — replaces gsap */
  const animateProp = (uniform, from, to, duration, ease, onDone) => {
    const start = performance.now();
    const step = () => {
      const p = clamp((performance.now() - start) / (duration * 1000), 0, 1);
      uniform.value = lerp(from, to, ease(p));
      if (p < 1) requestAnimationFrame(step);
      else if (onDone) onDone();
    };
    requestAnimationFrame(step);
  };

  const runTransition = (proceed) => {
    host.classList.add("is-active");
    mat.uniforms.uAlpha.value = 1;
    mat.uniforms.uProgress.value = 0;

    // FLOWING CHOCOLATE: One-way smooth flow (2.2s for slow luxurious feel)
    const duration = 2.2;
    
    animateProp(mat.uniforms.uProgress, 0, 1.15, duration, easeInOutSine, () => {
      // Flow complete - fade out the chocolate overlay
      animateProp(mat.uniforms.uAlpha, 1, 0, 0.4, easeOutCubic, () => {
        host.classList.remove("is-active");
        mat.uniforms.uProgress.value = 0;
        mat.uniforms.uAlpha.value = 1;
      });
    });
    
    // Page content changes when chocolate crosses halfway (at 50% for smooth reveal)
    // New page emerges SLOWLY from behind the flowing chocolate
    setTimeout(() => {
      proceed(); // Switch page content
      
      // Add slow emerge effect to new page
      const newContent = document.getElementById('root');
      if (newContent) {
        newContent.style.opacity = '0';
        newContent.style.transform = 'scale(0.98)';
        
        // Slowly fade in and scale up as chocolate reveals
        setTimeout(() => {
          newContent.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
          newContent.style.opacity = '1';
          newContent.style.transform = 'scale(1)';
        }, 50);
      }
    }, duration * 1000 * 0.5); // At 50% (1.1 seconds)
  };

  /* Hook into app.js navigation — expose globally */
  window.__chocolateTransition = runTransition;
};

/* ─── Bootstrap ─────────────────────────────────────────────────── */

// Wrap in error handler to ensure site loads even if WebGL fails
try {
  initLanding();
  initTransitions();
} catch (err) {
  console.error('WebGL initialization failed:', err);
  // Remove loader immediately if WebGL fails
  const loader = document.querySelector("[data-chocolate-loader]");
  if (loader) {
    loader.classList.add("is-complete");
    setTimeout(() => {
      try { loader.remove(); } catch (_) {}
      document.body.classList.remove("is-loading");
    }, 100);
  }
}
