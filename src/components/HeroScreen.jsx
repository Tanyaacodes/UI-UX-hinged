import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import * as THREE from 'three';

// --- GLSL SHADERS ---

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const simFragmentShader = `
  precision highp float;
  uniform sampler2D uFBOTexture;
  uniform vec2 uCurrentMouse;
  uniform vec2 uPrevMouse;
  uniform vec2 uVelocity;
  uniform float uSplatRadius;
  uniform float uSplatStrength;
  uniform float uDissipation;
  uniform float uMeltingSpeed;
  uniform float uTime;
  varying vec2 vUv;

  // Standard compact 2D Simplex Noise (Gustavson/McEwan)
  vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                       -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz - vec4(i1, 0.0, 0.0);
    i = mod(i, 289.0);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
    + i.x + vec3(0.0, i1.x, 1.0 ));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
      dot(x12.zw,x12.zw)), 0.0);
    m = m*m ;
    m = m*m ;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    // 1. Drip/Melting: sample previous state at Y offset + horizontal noise wave
    float noiseWave = snoise(vUv * 14.0 + vec2(0.0, uTime * 0.4)) * 0.00065;
    vec2 uvDrip = vUv + vec2(noiseWave, uMeltingSpeed);
    
    // Sample previous FBO state
    vec4 prevData = texture2D(uFBOTexture, uvDrip);
    
    // Decay values slowly (fluid memory/trails)
    vec2 displacement = prevData.xy * uDissipation;
    float density = prevData.z * (uDissipation * 0.982); // decay density slightly faster for clean fade
    
    // 2. Mouse splat: calculate distance to segment between prevMouse and currentMouse
    vec2 p = vUv;
    vec2 v = uCurrentMouse - uPrevMouse;
    vec2 w = p - uPrevMouse;
    
    float l2 = dot(v, v);
    float t = 0.0;
    if (l2 > 0.00001) {
        t = clamp(dot(w, v) / l2, 0.0, 1.0);
    }
    vec2 projection = uPrevMouse + t * v;
    float dist = length(p - projection);
    
    if (dist < uSplatRadius) {
        float influence = 1.0 - (dist / uSplatRadius);
        // smoothstep falloff for viscous fluid feel
        influence = smoothstep(0.0, 1.0, influence);
        
        // Add velocity vector to displacement (R, G channels)
        displacement += uVelocity * influence * uSplatStrength * 14.0;
        // Add density/glow to Blue channel
        density += influence * uSplatStrength * 2.5;
    }
    
    // Boundary clamp to prevent coordinate wrapping glitches at edges
    float edgeClamp = smoothstep(0.0, 0.015, vUv.x) * (1.0 - smoothstep(0.985, 1.0, vUv.x)) *
                      smoothstep(0.0, 0.015, vUv.y) * (1.0 - smoothstep(0.985, 1.0, vUv.y));
    displacement *= edgeClamp;
    density *= edgeClamp;
    
    gl_FragColor = vec4(displacement, density, 1.0);
  }
`;

const mainFragmentShader = `
  precision highp float;
  uniform sampler2D uFBOTexture;
  uniform sampler2D uTextTexture;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform float uRGBShift;
  uniform float uNoiseStrength;
  uniform float uTransition;
  uniform float uHoverState;
  varying vec2 vUv;

  // Standard compact 2D Simplex Noise (Gustavson/McEwan)
  vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                       -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz - vec4(i1, 0.0, 0.0);
    i = mod(i, 289.0);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
    + i.x + vec3(0.0, i1.x, 1.0 ));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
      dot(x12.zw,x12.zw)), 0.0);
    m = m*m ;
    m = m*m ;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    // 1. Get fluid displacement data from FBO
    vec3 fboData = texture2D(uFBOTexture, vUv).rgb;
    vec2 displacement = fboData.xy;
    float density = fboData.z;
    
    // 2. Compute text UVs with fluid distortion
    vec2 uvText = vUv;
    
    // Viscous downward melt during screen transition
    float dripAmt = uTransition * uTransition * 0.72;
    uvText.y += dripAmt * (1.0 + snoise(vUv * 7.0 + vec2(0.0, uTime * 2.5)) * 0.22);
    
    // Standard fluid displacement offset
    uvText += displacement * 0.16;
    
    // Localized button hover wiggles
    if (uHoverState > 0.0) {
        float hWiggle = snoise(vUv * 40.0 + vec2(0.0, uTime * 18.0)) * 0.003 * uHoverState;
        uvText += vec2(hWiggle);
    }
    
    // 3. Chromatic Aberration / RGB Shift
    // Proportional to local fluid displacement + base shift + transition progress
    float shift = uRGBShift + length(displacement) * 0.14 + uTransition * 0.07;
    
    // Flip Y coordinate for the canvas texture sampling to avoid setting gl.UNPACK_FLIP_Y_WEBGL (which triggers WebGL 3D texture warnings)
    vec2 uvTextFlipped = vec2(uvText.x, 1.0 - uvText.y);
    
    vec2 uvR = uvTextFlipped - vec2(shift, 0.0);
    vec2 uvG = uvTextFlipped;
    vec2 uvB = uvTextFlipped + vec2(shift, 0.0);
    
    float r = texture2D(uTextTexture, uvR).r;
    float g = texture2D(uTextTexture, uvG).g;
    float b = texture2D(uTextTexture, uvB).b;
    
    vec4 textSample = vec4(r, g, b, 1.0);
    float textAlpha = max(r, max(g, b));
    
    // 4. Psychologically Unstable Plasma Background
    // Smooth liquid noise patterns in deep black & neon crimsons
    float slowNoise = snoise(vUv * 3.5 - vec2(0.0, uTime * 0.07)) * 0.5 + 0.5;
    float fastNoise = snoise(vUv * 10.0 + vec2(0.0, uTime * 0.22)) * 0.5 + 0.5;
    float plasma = mix(slowNoise, fastNoise, 0.4);
    
    vec3 voidBlack = vec3(0.03, 0.002, 0.004); // deep dark crimson charcoal
    vec3 neonRed = vec3(0.7, 0.01, 0.04);       // glowing neon crimson
    vec3 moltenFlame = vec3(1.0, 0.06, 0.12);   // glowing molten highlights
    
    // Base plasma color
    vec3 bg = mix(voidBlack, neonRed, plasma * 0.20 + density * 0.55);
    
    // WebGL mask backdrop shadowing: darken background behind the text by 82%
    // to make text contrast pop out beautifully and be extremely readable!
    float textHalo = texture2D(uTextTexture, uvTextFlipped).r;
    float textHaloBlur = (
        texture2D(uTextTexture, uvTextFlipped + vec2(0.002, 0.0)).r +
        texture2D(uTextTexture, uvTextFlipped - vec2(0.002, 0.0)).r +
        texture2D(uTextTexture, uvTextFlipped + vec2(0.0, 0.002)).r +
        texture2D(uTextTexture, uvTextFlipped - vec2(0.0, 0.002)).r
    ) * 0.25;
    float backdropMask = max(textHalo, textHaloBlur);
    bg = mix(bg, vec3(0.01, 0.0, 0.0), backdropMask * 0.82); // 82% masking for ultimate readability!

    // Highlight tearing/shear zones in WebGL fluid
    float shear = length(displacement);
    bg += moltenFlame * smoothstep(0.015, 0.14, shear) * 1.6 * (1.0 - backdropMask * 0.5); // dim glow directly under text
    
    // 5. Compositing text and applying glow/bloom trails
    vec3 textBaseColor = vec3(r, g, b); // Shifted texture color so chromatic aberration is fully visible
    vec3 neonRedGlow = vec3(0.9, 0.01, 0.05); // intense neon red
    
    // Glow intensifies around distorted text letters
    float textGlow = smoothstep(0.0, 0.5, textAlpha) * density * 0.75;
    vec3 finalColor = mix(bg, textBaseColor + neonRedGlow * textGlow, textAlpha);
    
    // Glow border outline on melting edges
    float edge = smoothstep(0.08, 0.45, textAlpha) * (1.0 - smoothstep(0.45, 0.90, textAlpha));
    finalColor += neonRedGlow * edge * (0.35 + 2.4 * density);
    
    // Fluid mouse trails glow
    finalColor += neonRedGlow * density * 0.28;
    
    // 6. Brutalist Film Grain Noise & CRT Scanlines
    float grain = fract(sin(dot(vUv * (uTime + 1.15), vec2(12.9898, 78.233))) * 43758.5453);
    finalColor += (grain - 0.5) * uNoiseStrength;
    
    // Subtle brutalist screen scanlines
    float scanline = sin(vUv.y * uResolution.y * 1.3) * 0.04;
    finalColor -= vec3(scanline);
    
    // Vignette
    float vignette = vUv.x * vUv.y * (1.0 - vUv.x) * (1.0 - vUv.y);
    vignette = clamp(pow(vignette * 16.0, 0.38), 0.0, 1.0);
    finalColor *= vignette;
    
    // 7. Viscous Transition Dissolve to solid black
    finalColor = mix(finalColor, vec3(0.0), uTransition);
    
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

// --- MAIN REACT COMPONENT ---

const HeroScreen = ({ onNext }) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const buttonRef = useRef(null);
  
  const [isHovered, setIsHovered] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const isTransitioningRef = useRef(false);
  
  // Track parameters for offscreen rendering
  const widthRef = useRef(window.innerWidth);
  const heightRef = useRef(window.innerHeight);
  const isHoveredRef = useRef(false);
  const scrollStretchRef = useRef(0);
  
  // Three.js uniforms refs to access in event handlers
  const simUniformsRef = useRef(null);
  const mainUniformsRef = useRef(null);
  
  useEffect(() => {
    isHoveredRef.current = isHovered;
  }, [isHovered]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    // --- SETUP VARIABLES ---
    let width = Math.max(16, container.clientWidth);
    let height = Math.max(16, container.clientHeight);
    widthRef.current = width;
    heightRef.current = height;
    
    const dpr = Math.min(window.devicePixelRatio, 2);
    
    // Create Offscreen Typography Canvas
    const textCanvas = document.createElement('canvas');
    const textCtx = textCanvas.getContext('2d');
    
    const resizeTextCanvas = (w, h) => {
      const safeW = Math.max(16, w);
      const safeH = Math.max(16, h);
      textCanvas.width = safeW * dpr;
      textCanvas.height = safeH * dpr;
      textCtx.scale(dpr, dpr);
    };
    resizeTextCanvas(width, height);

    // --- THREE.JS SETUP ---
    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(dpr);

    const mainScene = new THREE.Scene();
    const simScene = new THREE.Scene();
    const orthoCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    
    // Setup FBO targets for Ping-Pong Fluid simulation
    const targetOptions = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.HalfFloatType,
      depthBuffer: false,
      stencilBuffer: false
    };
    
    let renderTarget1 = new THREE.WebGLRenderTarget(width, height, targetOptions);
    let renderTarget2 = new THREE.WebGLRenderTarget(width, height, targetOptions);

    const planeGeo = new THREE.PlaneGeometry(2, 2);

    // --- FBO FLUID SIMULATION SHADER ---
    const simUniforms = {
      uFBOTexture: { value: null },
      uCurrentMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uPrevMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uVelocity: { value: new THREE.Vector2(0, 0) },
      uSplatRadius: { value: 0.045 },
      uSplatStrength: { value: 0.07 },
      uDissipation: { value: 0.965 },
      uMeltingSpeed: { value: 0.0006 }, // viscous gravity melting downward drift
      uTime: { value: 0 }
    };
    simUniformsRef.current = simUniforms;

    const simMaterial = new THREE.ShaderMaterial({
      uniforms: simUniforms,
      vertexShader: vertexShader,
      fragmentShader: simFragmentShader,
      depthWrite: false,
      depthTest: false
    });
    
    const simMesh = new THREE.Mesh(planeGeo, simMaterial);
    simScene.add(simMesh);

    // --- MAIN SCREEN DISPLAY SHADER ---
    let textTexture = new THREE.CanvasTexture(textCanvas);
    textTexture.minFilter = THREE.LinearFilter;
    textTexture.magFilter = THREE.LinearFilter;
    textTexture.generateMipmaps = false; // Disable mipmaps for high performance and to prevent WebGL resizing/sub-texture copy issues!
    textTexture.format = THREE.RGBAFormat;
    textTexture.flipY = false;
    textTexture.premultiplyAlpha = false;

    const mainUniforms = {
      uFBOTexture: { value: null },
      uTextTexture: { value: textTexture },
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(width, height) },
      uRGBShift: { value: 0.0025 },
      uNoiseStrength: { value: 0.045 },
      uTransition: { value: 0.0 },
      uHoverState: { value: 0.0 }
    };
    mainUniformsRef.current = mainUniforms;

    const mainMaterial = new THREE.ShaderMaterial({
      uniforms: mainUniforms,
      vertexShader: vertexShader,
      fragmentShader: mainFragmentShader,
      depthWrite: false,
      depthTest: false
    });

    const mainMesh = new THREE.Mesh(planeGeo, mainMaterial);
    mainScene.add(mainMesh);

    // --- CANVAS TYPOGRAPHY RENDERING ---
    const drawOffscreenCanvas = (w, h, time) => {
      textCtx.clearRect(0, 0, w, h);

      const isMobile = w < 768;
      
      const titleY = h / 2 - (isMobile ? 70 : 50);
      const subtextY = h / 2 + (isMobile ? 15 : 30);
      const btnY = h / 2 + (isMobile ? 130 : 140);
      const scrollY = h - 65;

      // Ensure custom font ready redraws happen organically
      textCtx.textAlign = 'center';
      textCtx.textBaseline = 'middle';

      // 1. BRAND TITLE: "BRAINLAG"
      const titleFontSize = Math.max(48, Math.min(w * 0.12, 135));
      textCtx.font = `800 ${titleFontSize}px "Syne", sans-serif`;
      
      // Draw solid neon red stroke outline behind for high brutalist contrast & razor-sharp legibility
      textCtx.strokeStyle = '#ff003c';
      textCtx.lineWidth = Math.max(4, titleFontSize * 0.06); // Dynamic thick stroke outline!
      textCtx.lineJoin = 'round';
      textCtx.strokeText("BRAINLAG", w / 2, titleY);

      // Main typography fill in crisp white
      textCtx.fillStyle = '#ffffff';
      textCtx.fillText("BRAINLAG", w / 2, titleY);

      // 2. SUBHEADING: "site hu mai red ,flag hai tu green ...find love and lets make u win"
      const subFontSize = isMobile ? 14 : Math.max(16, Math.min(w * 0.021, 23));
      textCtx.font = `600 ${subFontSize}px "Space Grotesk", sans-serif`;
      textCtx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      
      if (isMobile) {
        // Mobile split into two lines manually
        textCtx.fillText("UI hu mai red ,flag hai tu griiin", w / 2, subtextY);
        textCtx.fillText("...lets find ur love and make u wiiin", w / 2, subtextY + 20);
      } else {
        textCtx.fillText(
          "UI hu mai red ,flag hai tu griiin ...lets find ur love & make u wiiin",
          w / 2,
          subtextY
        );
      }

      // 3. CTA BUTTON: "GO AHEAD"
      const btnW = 230;
      const btnH = 56;
      const btnX = w / 2 - btnW / 2;
      
      textCtx.save();
      textCtx.beginPath();
      // Draw a pill-shape rounded rect
      textCtx.roundRect(btnX, btnY, btnW, btnH, 28);
      
      if (isHoveredRef.current) {
        // Inverted white glass on hover
        textCtx.fillStyle = '#ffffff';
        textCtx.fill();
        textCtx.strokeStyle = '#ff003c';
        textCtx.lineWidth = 3.5;
        textCtx.stroke();
        
        // Inside Text
        textCtx.font = '700 16px "Space Grotesk", sans-serif';
        textCtx.fillStyle = '#ff003c';
        textCtx.fillText("GO AHEAD", w / 2, btnY + btnH / 2);
      } else {
        // Neon red fill, white glass outline
        textCtx.fillStyle = 'rgba(255, 0, 60, 0.98)';
        textCtx.fill();
        textCtx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
        textCtx.lineWidth = 2.0;
        textCtx.stroke();
        
        // Inside Text
        textCtx.font = '700 16px "Space Grotesk", sans-serif';
        textCtx.fillStyle = '#ffffff';
        textCtx.fillText("GO AHEAD", w / 2, btnY + btnH / 2);
      }
      textCtx.restore();

      // 4. SCROLL INDICATOR: Stretches and melts on scroll gesture
      textCtx.font = '700 12px "Space Grotesk", sans-serif';
      textCtx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      
      // Spaced typography for brutalist feeling
      textCtx.fillText("S C R O L L   T O   E X P L O R E", w / 2, scrollY);

      // Draw dynamic dripping vertical scroll-indicator line
      const lineLen = 30 + scrollStretchRef.current * 140; // scales up to 170px when scrolling!
      textCtx.beginPath();
      textCtx.moveTo(w / 2, scrollY + 15);
      textCtx.lineTo(w / 2, scrollY + 15 + lineLen);
      
      // Drip pointer caret
      textCtx.lineTo(w / 2 - 3, scrollY + 10 + lineLen);
      textCtx.moveTo(w / 2, scrollY + 15 + lineLen);
      textCtx.lineTo(w / 2 + 3, scrollY + 10 + lineLen);
      
      textCtx.strokeStyle = '#ff003c';
      textCtx.lineWidth = 2.5;
      textCtx.stroke();

      textTexture.needsUpdate = true;
    };

    // Trigger offscreen canvas draw immediately once Google fonts load
    document.fonts.ready.then(() => {
      drawOffscreenCanvas(width, height, 0);
    });

    // --- MOUSE TRACKING & INTERTIA ---
    const targetMouse = new THREE.Vector2(0.5, 0.5);
    const currentMouse = new THREE.Vector2(0.5, 0.5);
    const prevMouse = new THREE.Vector2(0.5, 0.5);
    const velocity = new THREE.Vector2(0, 0);
    let lastTime = performance.now();

    const handleMouseMove = (e) => {
      // Map screen coords to texture coordinate UV space (0 to 1, Y inverted)
      targetMouse.x = e.clientX / width;
      targetMouse.y = 1.0 - (e.clientY / height);
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        targetMouse.x = e.touches[0].clientX / width;
        targetMouse.y = 1.0 - (e.touches[0].clientY / height);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    // --- ANIMATION / SIMULATION RENDER LOOP ---
    const startTime = performance.now();
    let animFrameId = null;

    const renderLoop = () => {
      animFrameId = requestAnimationFrame(renderLoop);
      
      const time = (performance.now() - startTime) / 1000;
      const now = performance.now();
      const dt = Math.max((now - lastTime) / 1000, 0.001);
      lastTime = now;

      // 1. Mouse Velocity & Smooth Inertia Lerp
      velocity.subVectors(targetMouse, currentMouse);
      
      // Update previous mouse position
      prevMouse.copy(currentMouse);
      
      // Lerp mouse towards target to create gooey inertia
      currentMouse.lerp(targetMouse, 0.16);
      
      // Scale down velocity to prevent extreme bursts
      velocity.multiplyScalar(0.08);

      // Decelerate scroll stretch factor (return scroll line to original size)
      scrollStretchRef.current += (0 - scrollStretchRef.current) * 0.08;

      // 2. Redraw offscreen typography canvas to capture wiggles and hovers
      drawOffscreenCanvas(width, height, time);

      // 3. FBO Simulation Step (Ping-Pong buffers)
      simUniforms.uTime.value = time;
      simUniforms.uPrevMouse.value.copy(prevMouse);
      simUniforms.uCurrentMouse.value.copy(currentMouse);
      simUniforms.uVelocity.value.copy(velocity);
      simUniforms.uFBOTexture.value = renderTarget1.texture;

      renderer.setRenderTarget(renderTarget2);
      renderer.render(simScene, orthoCamera);

      // Ping-pong buffer swap
      const temp = renderTarget1;
      renderTarget1 = renderTarget2;
      renderTarget2 = temp;

      // 4. Main Screen Display Step
      mainUniforms.uTime.value = time;
      mainUniforms.uFBOTexture.value = renderTarget1.texture;
      
      renderer.setRenderTarget(null);
      renderer.render(mainScene, orthoCamera);
    };
    renderLoop();

    // --- RESPONSIVE RESIZE HANDLER ---
    const handleResize = () => {
      width = Math.max(16, container.clientWidth);
      height = Math.max(16, container.clientHeight);
      widthRef.current = width;
      heightRef.current = height;
      
      renderer.setSize(width, height);
      resizeTextCanvas(width, height);
      
      // Re-allocate dynamic CanvasTexture on resize to prevent glCopySubTextureCHROMIUM offset overflow bounds mismatch warnings
      if (textTexture) textTexture.dispose();
      textTexture = new THREE.CanvasTexture(textCanvas);
      textTexture.minFilter = THREE.LinearFilter;
      textTexture.magFilter = THREE.LinearFilter;
      textTexture.generateMipmaps = false;
      textTexture.format = THREE.RGBAFormat;
      textTexture.flipY = false;
      textTexture.premultiplyAlpha = false;
      mainUniforms.uTextTexture.value = textTexture;
      
      renderTarget1.setSize(width, height);
      renderTarget2.setSize(width, height);
      
      mainUniforms.uResolution.value.set(width, height);
      
      drawOffscreenCanvas(width, height, (performance.now() - startTime) / 1000);
    };
    window.addEventListener('resize', handleResize);

    // --- CLEANUP ON COMPONENT UNMOUNT ---
    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      planeGeo.dispose();
      simMaterial.dispose();
      mainMaterial.dispose();
      renderTarget1.dispose();
      renderTarget2.dispose();
      textTexture.dispose();
    };
  }, []);

  // --- TRANSITION ANIMATION TRIGGER ---
  const triggerTransition = () => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;
    setIsTransitioning(true);

    const mainUniforms = mainUniformsRef.current;
    const simUniforms = simUniformsRef.current;
    if (!mainUniforms || !simUniforms) {
      onNext();
      return;
    }

    // Play visual melting explosion
    const tl = gsap.timeline({
      onComplete: () => {
        onNext();
      }
    });

    // 1. Melt the entire screen downwards aggressively into black
    tl.to(mainUniforms.uTransition, {
      value: 1.0,
      duration: 1.9,
      ease: 'power3.inOut'
    });

    // 2. Explode the mouse trails and distortion velocity to maximum liquid pull
    tl.to(simUniforms.uSplatStrength, {
      value: 0.65,
      duration: 0.6,
      ease: 'power1.in'
    }, 0);
    
    tl.to(simUniforms.uMeltingSpeed, {
      value: 0.05,
      duration: 1.2,
      ease: 'power2.in'
    }, 0);
  };

  // --- SCROLL INTERACTION GESTURE ---
  useEffect(() => {
    let touchStartY = 0;
    
    const handleWheel = (e) => {
      if (isTransitioningRef.current) return;
      
      // If scroll down is detected
      if (e.deltaY > 15) {
        scrollStretchRef.current = Math.min(scrollStretchRef.current + e.deltaY * 0.0018, 0.8);
        
        // Inject splash in FBO fluid simulation
        if (simUniformsRef.current) {
          simUniformsRef.current.uVelocity.value.set(0, -e.deltaY * 0.005);
          simUniformsRef.current.uPrevMouse.value.set(0.5, 0.1);
          simUniformsRef.current.uCurrentMouse.value.set(0.5, 0.1);
        }

        // Trigger transition if scrolled beyond threshold
        if (scrollStretchRef.current > 0.45) {
          triggerTransition();
        }
      }
    };

    const handleTouchStart = (e) => {
      if (e.touches && e.touches[0]) {
        touchStartY = e.touches[0].clientY;
      }
    };

    const handleTouchMoveScroll = (e) => {
      if (isTransitioningRef.current || !e.touches || !e.touches[0]) return;
      
      const touchY = e.touches[0].clientY;
      const diffY = touchStartY - touchY; // positive is swipe up (scroll down)

      if (diffY > 10) {
        scrollStretchRef.current = Math.min(scrollStretchRef.current + diffY * 0.0035, 0.8);
        
        if (simUniformsRef.current) {
          simUniformsRef.current.uVelocity.value.set(0, -diffY * 0.007);
          simUniformsRef.current.uPrevMouse.value.set(0.5, 0.1);
          simUniformsRef.current.uCurrentMouse.value.set(0.5, 0.1);
        }

        if (scrollStretchRef.current > 0.45) {
          triggerTransition();
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMoveScroll, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMoveScroll);
    };
  }, []);

  // --- BUTTON HOVER GSAP ANIMATION ---
  const handleMouseEnter = () => {
    if (isTransitioning) return;
    setIsHovered(true);
    
    // Spring up uHoverState to distort text wiggles slightly around the button
    if (mainUniformsRef.current) {
      gsap.to(mainUniformsRef.current.uHoverState, {
        value: 1.0,
        duration: 0.5,
        ease: 'elastic.out(1.1, 0.4)'
      });
    }
  };

  const handleMouseLeave = () => {
    if (isTransitioning) return;
    setIsHovered(false);
    
    if (mainUniformsRef.current) {
      gsap.to(mainUniformsRef.current.uHoverState, {
        value: 0.0,
        duration: 0.5,
        ease: 'power2.out'
      });
    }
  };

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-screen bg-[#050505] overflow-hidden flex flex-col items-center justify-center select-none"
    >
      {/* 
        WebGL Canvas for Melting/Liquid Distortion 
      */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full block z-10 pointer-events-none"
      />
      
      {/* 
        Transparent HTML Overlay: 
        Ensures 100% accurate responsive positioning, accessibilities, copy/paste SEO structure,
        and provides transparent hover and click targets exactly matching the WebGL Canvas.
      */}
      <div className="absolute inset-0 z-20 pointer-events-none flex flex-col items-center justify-center p-4">
        {/* Invisible SEO accessible structure */}
        <h1 className="sr-only">BRAINLAG</h1>
        <p className="sr-only">UI hu mai red ,flag hai tu griiin ...lets find ur love and make u wiiin</p>
        
        {/* Transparent Interactive Button Overlay overlayed mathematically */}
        <button
          ref={buttonRef}
          onClick={triggerTransition}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          disabled={isTransitioning}
          className={`absolute pointer-events-auto transition-all duration-300 rounded-full cursor-pointer
            ${isTransitioning ? 'pointer-events-none opacity-0' : 'opacity-0'}
            /* Mathematical responsive positioning overlaying offscreen canvas button perfectly */
            top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
            mt-[140px] md:mt-[140px] max-md:mt-[130px]
            w-[230px] h-[56px]
          `}
          aria-label="Go Ahead"
        />
      </div>

      {/* Screen reader transition flash */}
      {isTransitioning && (
        <div className="sr-only" aria-live="assertive">
          Transitioning to next screen. Screen is melting.
        </div>
      )}
    </div>
  );
};

export default HeroScreen;
