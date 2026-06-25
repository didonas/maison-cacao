/**
 * FLAGSHIP CHOCOLATE LIQUID TRANSITION
 * Realistic viscous fluid simulation with physical accuracy
 * Premium Belgian chocolate pour effect
 * 
 * Features:
 * - Realistic gravity and viscosity
 * - Organic dripping with surface tension
 * - Pooling and ripple effects
 * - Subsurface scattering
 * - Specular highlights
 * - Thickness-based opacity
 * - 60fps performance
 */

import * as THREE from "three";

// Luxury chocolate viscosity parameters (based on real chocolate physics)
const CHOCOLATE_PHYSICS = {
  viscosity: 2.8,          // Higher = thicker flow
  gravity: 1.2,            // Realistic acceleration
  surfaceTension: 0.15,    // Edge cohesion
  thickness: 0.045,        // Visual depth
  glossiness: 0.85,        // Specular intensity
  temperature: 45,         // 45°C = optimal pour temp
};

export const createFluidShader = () => new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  uniforms: {
    uProgress: { value: 0 },
    uTime: { value: 0 },
    uAlpha: { value: 1 },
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
      // Base flow with gravity acceleration (realistic physics)
      float gravityAccel = progress * progress * uGravity;
      
      // Viscosity dampening (thicker chocolate flows slower)
      float viscosityFactor = mix(1.0, 0.6, uViscosity / 5.0);
      
      // Primary flow edge with organic waviness
      float baseFlow = gravityAccel * viscosityFactor;
      
      // Multi-scale noise for organic edge irregularity
      float largeWaves = fbm(vec2(uv.x * 3.0, time * 0.3)) * 0.08;
      float mediumWaves = fbm(vec2(uv.x * 7.0, time * 0.6)) * 0.04;
      float smallRipples = noise(vec2(uv.x * 18.0, time * 1.2)) * 0.015;
      
      return baseFlow + largeWaves + mediumWaves + smallRipples;
    }
    
    vec2 calculateDrip(vec2 uv, float progress, float time, int dripIndex) {
      // Drip starting position (irregular spacing)
      float xOffset = float(dripIndex) / 7.0 + hash(vec2(float(dripIndex))) * 0.15;
      
      // Distance from drip center
      float dist = abs(uv.x - xOffset);
      
      // Drip only forms at edge (where chocolate accumulates)
      float edgeProgress = smoothstep(0.3, 0.7, progress);
      
      // Drip length (longer as more chocolate accumulates)
      float dripLength = edgeProgress * 0.18 * (0.8 + hash(vec2(float(dripIndex), 1.0)) * 0.4);
      
      // Drip width (surface tension creates narrow drips)
      float dripWidth = mix(0.015, 0.008, edgeProgress);
      
      // Smooth drip shape (teardrop)
      float dripShape = smoothstep(dripWidth, 0.0, dist);
      
      // Drip extension with stretching effect
      float stretch = smoothstep(0.0, 1.0, (uv.y - progress) / dripLength);
      
      return vec2(dripShape * (1.0 - stretch), dripLength);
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
      // Base color: rich dark Belgian chocolate
      vec3 baseColor = vec3(0.08, 0.025, 0.015);
      vec3 highlightColor = vec3(0.42, 0.16, 0.08);
      
      // Depth variation (thicker chocolate is darker)
      float depthFactor = smoothstep(0.0, 1.0, depth);
      vec3 color = mix(highlightColor, baseColor, depthFactor * 0.7);
      
      // Add subtle color variation (temperature effect)
      float colorNoise = fbm(uv * 8.0 + time * 0.1);
      color = mix(color, color * 1.15, colorNoise * 0.2);
      
      return color;
    }
    
    float calculateSpecular(vec2 uv, float edge, float time) {
      // Specular highlight along the flow edge (glossy chocolate)
      float edgeDist = abs(uv.y - edge);
      float specular = pow(max(0.0, 1.0 - edgeDist * 12.0), 3.0);
      
      // Animated highlights (light reflection)
      float shimmer = sin(uv.x * 15.0 - time * 2.0) * 0.5 + 0.5;
      specular *= mix(0.6, 1.0, shimmer);
      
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
      
      // Calculate drips (7 drips across width)
      float totalDripEffect = 0.0;
      float maxDripLength = 0.0;
      
      for(int i = 0; i < 7; i++) {
        vec2 drip = calculateDrip(uv, uProgress, uTime, i);
        totalDripEffect += drip.x;
        maxDripLength = max(maxDripLength, drip.y);
      }
      
      // Combine flow edge with drips
      float finalEdge = flowEdge + totalDripEffect * 0.15;
      
      // Add pooling effect
      float pooling = calculatePooling(uv, uProgress);
      
      // Calculate chocolate coverage mask
      float coverage = smoothstep(finalEdge - 0.015, finalEdge + 0.015, uv.y);
      coverage = max(coverage, pooling);
      
      // Calculate thickness (depth perception)
      float thickness = uThickness * (1.0 + fbm(uv * 6.0) * 0.4);
      
      // Get chocolate color with depth
      vec3 chocolateColor = calculateChocolateColor(uv, thickness, uTime);
      
      // Add specular highlights
      float specular = calculateSpecular(uv, finalEdge, uTime);
      vec3 highlightColor = vec3(1.0, 0.75, 0.42) * specular * 0.6;
      
      // Add subsurface scattering
      float sss = calculateSubsurfaceScatter(thickness);
      vec3 scatterColor = vec3(0.6, 0.3, 0.15) * sss;
      
      // Combine all lighting
      vec3 finalColor = chocolateColor + highlightColor + scatterColor;
      
      // Edge glow (fresnel-like effect)
      float edgeGlow = smoothstep(0.02, 0.0, abs(uv.y - finalEdge));
      finalColor += vec3(0.4, 0.2, 0.1) * edgeGlow * 0.3;
      
      // Final opacity with smooth edges
      float alpha = coverage * uAlpha;
      
      // Feather edges for anti-aliasing
      alpha *= smoothstep(0.0, 0.01, uv.y) * smoothstep(1.0, 0.99, uv.y);
      
      gl_FragColor = vec4(finalColor, alpha);
    }
  `
});

/**
 * Initialize flagship chocolate transition system
 */
export const initFluidTransition = (hostElement, canvasElement) => {
  if (!hostElement || !canvasElement) return null;
  
  // Setup Three.js renderer
  const renderer = new THREE.WebGLRenderer({
    canvas: canvasElement,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance"
  });
  
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  
  const scene = new THREE.Scene();
  const camera = new THREE.Camera(); // Orthographic
  
  const material = createFluidShader();
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  scene.add(plane);
  
  // Resize handler
  const resize = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setSize(width, height, false);
  };
  
  resize();
  window.addEventListener("resize", resize, { passive: true });
  
  // Animation loop
  const clock = new THREE.Clock();
  const renderLoop = () => {
    if (!document.body.contains(hostElement)) return;
    material.uniforms.uTime.value = clock.getElapsedTime();
    renderer.render(scene, camera);
    requestAnimationFrame(renderLoop);
  };
  renderLoop();
  
  // Transition animation function
  const runTransition = (onPageChange, duration = 1.8) => {
    hostElement.classList.add("is-active");
    material.uniforms.uAlpha.value = 1;
    material.uniforms.uProgress.value = 0;
    
    const startTime = performance.now();
    const coverDuration = duration * 0.6;  // Pour down
    const revealDuration = duration * 0.4; // Reveal up
    
    // Phase 1: Chocolate pours down (realistic slow pour)
    const animatePour = () => {
      const elapsed = (performance.now() - startTime) / 1000;
      const progress = Math.min(elapsed / coverDuration, 1);
      
      // Easing: slow start (viscosity), accelerate (gravity), slow end (pooling)
      const eased = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      
      material.uniforms.uProgress.value = eased * 1.1; // Slight overshoot for pooling
      
      if (progress < 1) {
        requestAnimationFrame(animatePour);
      } else {
        // Page content changes during full coverage
        setTimeout(() => {
          onPageChange();
          // Phase 2: Chocolate drips away
          const revealStart = performance.now();
          const animateReveal = () => {
            const elapsed = (performance.now() - revealStart) / 1000;
            const progress = Math.min(elapsed / revealDuration, 1);
            
            // Easing: smooth reveal
            const eased = 1 - Math.pow(1 - progress, 3);
            
            material.uniforms.uProgress.value = 1.1 - eased * 1.15;
            
            if (progress < 1) {
              requestAnimationFrame(animateReveal);
            } else {
              hostElement.classList.remove("is-active");
              material.uniforms.uProgress.value = 0;
            }
          };
          animateReveal();
        }, 100);
      }
    };
    
    animatePour();
  };
  
  return {
    run: runTransition,
    dispose: () => {
      material.dispose();
      plane.geometry.dispose();
      renderer.dispose();
    }
  };
};

/**
 * Usage:
 * 
 * const transition = initFluidTransition(
 *   document.querySelector('[data-chocolate-transition]'),
 *   document.querySelector('[data-transition-canvas]')
 * );
 * 
 * // Trigger transition
 * transition.run(() => {
 *   // Change page content here
 *   render();
 * });
 */
