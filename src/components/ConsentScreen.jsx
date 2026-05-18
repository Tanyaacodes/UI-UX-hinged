import React, { useState, useEffect, useRef } from 'react';
import { playBassDrop, playHeartbeat, playGlitch, playGlassShatter, playTornado, stopTornado, playCatBounce, stopCatBounce, playRoastAudio, stopRoastAudio } from '../utils/audio';
import SmashWall from './SmashWall';

// --- RETRO PASSWEIRD PSYCHEDELIC COLLAGE BACKDROP ---
const PassweirdBackground = ({ greenOverlay = false }) => {
  const items = [
    { char: "👁️", size: "text-7xl", x: "10%", y: "15%", rot: "rotate-[15deg]" },
    { char: "🤡", size: "text-8xl", x: "85%", y: "12%", rot: "rotate-[-20deg]" },
    { char: "🍔", size: "text-7xl", x: "75%", y: "78%", rot: "rotate-[30deg]" },
    { char: "🌭", size: "text-6xl", x: "15%", y: "82%", rot: "rotate-[-10deg]" },
    { char: "🌸", size: "text-5xl", x: "45%", y: "85%", rot: "rotate-[45deg]" },
    { char: "🪰", size: "text-4xl", x: "35%", y: "18%", rot: "rotate-[-15deg]" },
    { char: "🪰", size: "text-4xl", x: "65%", y: "22%", rot: "rotate-[25deg]" },
    { char: "👽", size: "text-7xl", x: "88%", y: "45%", rot: "rotate-[5deg]" },
    { char: "🐱", size: "text-7xl", x: "5%", y: "48%", rot: "rotate-[-25deg]" },
    { char: "🚩", size: "text-6xl", x: "50%", y: "8%", rot: "rotate-[10deg]" },
  ];

  return (
    <div className={`absolute top-0 left-0 w-full h-full z-0 overflow-hidden pointer-events-none select-none transition-all duration-700 ${greenOverlay ? 'bg-[#1aff1a] mix-blend-multiply' : 'bg-[#fffbeb]'}`}>
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.04] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIi8+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiNmZmYiLz4KPC9zdmc+')] bg-repeat" />
      {items.map((item, idx) => (
        <div
          key={idx}
          className={`absolute ${item.size} ${item.rot} ${greenOverlay ? 'opacity-85 grayscale contrast-125' : 'opacity-90'} transition-all duration-500 hover:scale-110 filter drop-shadow-[4px_4px_0_rgba(0,0,0,0.15)]`}
          style={{ left: item.x, top: item.y }}
        >
          {item.char}
        </div>
      ))}
      <div className="absolute inset-4 border-[6px] border-black border-dashed opacity-25 rounded-[30px]" />
    </div>
  );
};

// --- PARAMETERIZABLE ALIEN CAT SVG ---
const BouncingCatSVG = ({ color = "#6b7280", eyeColor = "#00ff00" }) => {
  return (
    <svg className="w-full h-full" viewBox="0 0 200 200">
      <path d="M 40 180 L 10 110 L 60 135 Z" fill={color} stroke="black" strokeWidth="4" strokeLinejoin="round" />
      <path d="M 160 180 L 190 110 L 140 135 Z" fill={color} stroke="black" strokeWidth="4" strokeLinejoin="round" />
      <path d="M 38 175 L 18 120 L 52 138 Z" fill="#f472b6" />
      <path d="M 162 175 L 182 120 L 148 138 Z" fill="#f472b6" />
      <ellipse cx="100" cy="180" rx="75" ry="60" fill={color} stroke="black" strokeWidth="4" />
      <path d="M 25 180 Q 5 180 20 160" fill="none" stroke="black" strokeWidth="4" />
      <path d="M 175 180 Q 195 180 180 160" fill="none" stroke="black" strokeWidth="4" />
      <ellipse cx="65" cy="165" rx="20" ry="12" fill={eyeColor} stroke="black" strokeWidth="4" transform="rotate(-15 65 165)" />
      <ellipse cx="135" cy="165" rx="20" ry="12" fill={eyeColor} stroke="black" strokeWidth="4" transform="rotate(15 135 165)" />
      <ellipse cx="65" cy="165" rx="8" ry="12" fill="black" transform="rotate(-15 65 165)" />
      <ellipse cx="135" cy="165" rx="8" ry="12" fill="black" transform="rotate(15 135 165)" />
      <circle cx="65" cy="165" r="4" fill="#a3e635" />
      <circle cx="135" cy="165" r="4" fill="#a3e635" />
      <polygon points="95,182 105,182 100,187" fill="#f472b6" stroke="black" strokeWidth="2" />
      <path d="M 95 192 Q 100 196 100 192 Q 100 196 105 192" fill="none" stroke="black" strokeWidth="3" />
      <line x1="20" y1="180" x2="-10" y2="182" stroke="black" strokeWidth="3" />
      <line x1="20" y1="185" x2="-10" y2="192" stroke="black" strokeWidth="3" />
      <line x1="180" y1="180" x2="210" y2="182" stroke="black" strokeWidth="3" />
      <line x1="180" y1="185" x2="210" y2="192" stroke="black" strokeWidth="3" />
    </svg>
  );
};

// --- ALIEN EYE GREY CAT ILLUSTRATION ---
const AlienCat = () => {
  return (
    <div className="absolute bottom-0 left-0 w-48 h-48 md:w-64 md:h-64 z-10 pointer-events-none select-none filter drop-shadow-[0px_-5px_15px_rgba(0,255,0,0.4)] animate-pulse">
      <svg className="w-full h-full" viewBox="0 0 200 200">
        <path d="M 40 180 L 10 110 L 60 135 Z" fill="#6b7280" stroke="black" strokeWidth="4" strokeLinejoin="round" />
        <path d="M 160 180 L 190 110 L 140 135 Z" fill="#6b7280" stroke="black" strokeWidth="4" strokeLinejoin="round" />
        <path d="M 38 175 L 18 120 L 52 138 Z" fill="#f472b6" />
        <path d="M 162 175 L 182 120 L 148 138 Z" fill="#f472b6" />
        <ellipse cx="100" cy="180" rx="75" ry="60" fill="#4b5563" stroke="black" strokeWidth="4" />
        <path d="M 25 180 Q 5 180 20 160" fill="none" stroke="black" strokeWidth="4" />
        <path d="M 175 180 Q 195 180 180 160" fill="none" stroke="black" strokeWidth="4" />
        <ellipse cx="65" cy="165" rx="20" ry="12" fill="#00ff00" stroke="black" strokeWidth="4" transform="rotate(-15 65 165)" />
        <ellipse cx="135" cy="165" rx="20" ry="12" fill="#00ff00" stroke="black" strokeWidth="4" transform="rotate(15 135 165)" />
        <ellipse cx="65" cy="165" rx="8" ry="12" fill="black" transform="rotate(-15 65 165)" />
        <ellipse cx="135" cy="165" rx="8" ry="12" fill="black" transform="rotate(15 135 165)" />
        <circle cx="65" cy="165" r="4" fill="#a3e635" />
        <circle cx="135" cy="165" r="4" fill="#a3e635" />
        <polygon points="95,182 105,182 100,187" fill="#f472b6" stroke="black" strokeWidth="2" />
        <path d="M 95 192 Q 100 196 100 192 Q 100 196 105 192" fill="none" stroke="black" strokeWidth="3" />
        <line x1="20" y1="180" x2="-10" y2="182" stroke="black" strokeWidth="3" />
        <line x1="20" y1="185" x2="-10" y2="192" stroke="black" strokeWidth="3" />
        <line x1="180" y1="180" x2="210" y2="182" stroke="black" strokeWidth="3" />
        <line x1="180" y1="185" x2="210" y2="192" stroke="black" strokeWidth="3" />
      </svg>
    </div>
  );
};

const ROASTS = [
  {
    slide1: { line1: "BUT DON'T WORRY...", line2: "NEITHER DOES" },
    slide2: { line1: "YOUR LAST PIECE OF", line2: "SELF-RESPECT." }
  },
  {
    slide1: { line1: "EVEN OUR SYSTEM", line2: "SWIPED LEFT ON YOU." },
    slide2: { line1: "PLEASE SEEK", line2: "SPIRITUAL HELP." }
  },
  {
    slide1: { line1: "EVEN GOOGLE MAPS", line2: "CANNOT LOCATE" },
    slide2: { line1: "THE COORDINATES OF", line2: "YOUR MATCH." }
  },
  {
    slide1: { line1: "EVEN GOD IS", line2: "LOOKING AT YOUR BIO" },
    slide2: { line1: "AND LEAVING YOU", line2: "ON READ." }
  }
];

const ConsentScreen = ({ onNext }) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const animationFrameIdRef = useRef(null);
  const bg2ImageRef = useRef(null);

  useEffect(() => {
    const img = new Image();
    img.src = './bg_2.jpg';
    img.onload = () => {
      bg2ImageRef.current = img;
    };
  }, []);

  const [isShattered, setIsShattered] = useState(false);
  const [fadeCanvas, setFadeCanvas] = useState(false);
  const [removeCanvas, setRemoveCanvas] = useState(false);
  const [spiralSlide, setSpiralSlide] = useState(0);
  const [activeRoastIndex, setActiveRoastIndex] = useState(0);

  // --- CAT BOUNCE PHYSICS ENGINE ---
  const [isCatBounceActive, setIsCatBounceActive] = useState(false);
  const [bouncingCats, setBouncingCats] = useState([]);

  const bouncingCatsRef = useRef([]);
  const catElementsRef = useRef({});
  const catPhysicsActiveRef = useRef(false);
  const dragActiveCatIdRef = useRef(null);
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const catPhysicsFrameIdRef = useRef(null);

  const CAT_TYPES = [
    { color: "#4b5563", eyeColor: "#00ff00", w: 100, h: 100 }, // Classic grey
    { color: "#ff3366", eyeColor: "#00f0ff", w: 120, h: 120 }, // Hot pink ex
    { color: "#00f0ff", eyeColor: "#ff3366", w: 90, h: 90 },   // Cyan toxic
    { color: "#a3e635", eyeColor: "#6b21a8", w: 110, h: 110 }, // Lime green red-flag
    { color: "#f59e0b", eyeColor: "#ffffff", w: 105, h: 105 }, // Neon orange therapist
    { color: "#8b5cf6", eyeColor: "#00ff00", w: 125, h: 125 }, // Purple giant delusion
    { color: "#ec4899", eyeColor: "#a3e635", w: 95, h: 95 }    // Pink cute minimum
  ];

  const initBouncingCats = () => {
    const w = window.innerWidth;
    const list = CAT_TYPES.map((type, idx) => ({
      id: `cat-${idx}`,
      color: type.color,
      eyeColor: type.eyeColor,
      w: type.w,
      h: type.h,
      x: Math.random() * (w - type.w - 40) + 20,
      y: -Math.random() * 400 - type.h, // Launch from above the screen
      vx: (Math.random() - 0.5) * 12,
      vy: Math.random() * 8 + 3,
      rotation: Math.random() * 360,
      vRotation: (Math.random() - 0.5) * 6,
      isDragging: false
    }));
    bouncingCatsRef.current = list;
    setBouncingCats(list);
  };

  const handleCatGrab = (catId, e) => {
    e.preventDefault();
    const clientX = e.clientX || (e.touches && e.touches[0].clientX);
    const clientY = e.clientY || (e.touches && e.touches[0].clientY);

    const cat = bouncingCatsRef.current.find(c => c.id === catId);
    if (!cat) return;

    dragActiveCatIdRef.current = catId;
    dragOffsetRef.current = {
      x: clientX - cat.x,
      y: clientY - cat.y
    };
    playGlitch();
  };

  const handleCatRelease = () => {
    dragActiveCatIdRef.current = null;
  };

  const triggerCatBounceButton = () => {
    playBassDrop();
    playCatBounce();
    bouncingCatsRef.current.forEach(cat => {
      cat.vy = -Math.random() * 18 - 18; // Flings high in the air
      cat.vx = (Math.random() - 0.5) * 24; // Spreads horizontally
      cat.vRotation = (Math.random() - 0.5) * 20; // Fast spin
    });
  };

  const updateCatPhysics = () => {
    if (!catPhysicsActiveRef.current) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    const gravity = 0.52;
    const bounceFactor = 0.76; // Elastic spring!
    const airResistance = 0.985;
    const groundFriction = 0.94;

    const mouseX = mouseRef.current.x;
    const mouseY = mouseRef.current.y;

    bouncingCatsRef.current.forEach((cat) => {
      const el = catElementsRef.current[cat.id];
      if (!el) return;

      if (cat.id === dragActiveCatIdRef.current) {
        const targetX = mouseX - dragOffsetRef.current.x;
        const targetY = mouseY - dragOffsetRef.current.y;

        cat.vx = (targetX - cat.x) * 0.35;
        cat.vy = (targetY - cat.y) * 0.35;

        cat.x = targetX;
        cat.y = targetY;

        cat.vRotation = cat.vx * 1.5;
        cat.rotation += cat.vRotation;
      } else {
        cat.vy += gravity;
        cat.vx *= airResistance;
        cat.vy *= airResistance;

        // Pointer repulsion push when sweeping the cursor past
        const centerX = cat.x + cat.w / 2;
        const centerY = cat.y + cat.h / 2;
        const dx = centerX - mouseX;
        const dy = centerY - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 180) {
          const pushForce = (180 - dist) * 0.08;
          cat.vx += (dx / (dist || 1)) * pushForce;
          cat.vy += (dy / (dist || 1)) * pushForce;
          cat.vRotation += (dx > 0 ? 1 : -1) * pushForce * 0.15;
        }

        cat.x += cat.vx;
        cat.y += cat.vy;
        cat.rotation += cat.vRotation;

        // Floor Bounce
        if (cat.y + cat.h >= h) {
          cat.y = h - cat.h;
          cat.vy = -Math.abs(cat.vy) * bounceFactor;
          cat.vx *= groundFriction;
          cat.vRotation = cat.vx * 0.45;
        }

        // Left Boundary Bounce
        if (cat.x <= 0) {
          cat.x = 0;
          cat.vx = Math.abs(cat.vx) * bounceFactor;
          cat.vRotation = -cat.vRotation * 0.8;
        }

        // Right Boundary Bounce
        if (cat.x + cat.w >= w) {
          cat.x = w - cat.w;
          cat.vx = -Math.abs(cat.vx) * bounceFactor;
          cat.vRotation = -cat.vRotation * 0.8;
        }

        // Ceiling Bounce
        if (cat.y <= 0) {
          cat.y = 0;
          cat.vy = Math.abs(cat.vy) * bounceFactor;
        }
      }

      el.style.transform = `translate3d(${cat.x}px, ${cat.y}px, 0px) rotate(${cat.rotation}deg)`;
    });

    catPhysicsFrameIdRef.current = requestAnimationFrame(updateCatPhysics);
  };

  useEffect(() => {
    if (isCatBounceActive) {
      catPhysicsActiveRef.current = true;
      catPhysicsFrameIdRef.current = requestAnimationFrame(updateCatPhysics);
    }
    return () => {
      catPhysicsActiveRef.current = false;
      if (catPhysicsFrameIdRef.current) cancelAnimationFrame(catPhysicsFrameIdRef.current);
    };
  }, [isCatBounceActive]);

  // --- RED PRANK WALL SYSTEM (smashthewalls.com style) ---
  const [showRedPrankWall, setShowRedPrankWall] = useState(false);
  useEffect(() => {
    if (isShattered) {
      const prankTimer = setTimeout(() => {
        setShowRedPrankWall(true);
        playGlitch();
      }, 10000); // Trigger prank exactly 10 seconds after shatter welcome!
      return () => clearTimeout(prankTimer);
    }
  }, [isShattered]);

  // Dragging states
  const draggedShardRef = useRef(null);
  const pointerOffsetRef = useRef({ x: 0, y: 0 });
  const pointerPosRef = useRef({ x: 0, y: 0 });
  const prevPointerPosRef = useRef({ x: 0, y: 0 });

  // Physics simulation data
  const shardsRef = useRef([]);
  const canvasSizeRef = useRef({ width: window.innerWidth, height: window.innerHeight });

  // --- TORNADO SYSTEM STATES & REFS ---
  const [puzzleState, setPuzzleState] = useState('not_started'); // 'not_started', 'sucking', 'chasing', 'solved'
  const [countdown, setCountdown] = useState(5.0);
  const [particles, setParticles] = useState([]);

  const particlesRef = useRef([]);
  const tsunamiCanvasRef = useRef(null);
  const mouseRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const sparksRef = useRef([]);
  const tornadoParticlesRef = useRef([]);
  const tsunamiAnimationFrameRef = useRef(null);
  const countdownIntervalRef = useRef(null);
  const phaseTimerRef = useRef(null);

  const triggerTsunami = () => {
    if (puzzleState !== 'not_started') return;

    playBassDrop();
    playGlitch();
    playTornado();

    const parentRect = containerRef.current.getBoundingClientRect();
    const newParticles = [];
    const cx = parentRect.width / 2;
    const cy = parentRect.height / 2;

    // Measure words and split into individual character particles
    const wordEls = containerRef.current.querySelectorAll('.tsunami-word');
    const words = ["WHAT", "TYPE", "ARE", "U", "LOOKING", "FOR?"];
    wordEls.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      const wordText = words[idx] || el.innerText;
      const letters = wordText.split('');
      const N = letters.length;
      const charWidth = rect.width / N;

      letters.forEach((char, charIdx) => {
        if (char === ' ') return; // Skip spaces
        const px = rect.left - parentRect.left + charIdx * charWidth;
        const py = rect.top - parentRect.top;

        const dx = px + charWidth / 2 - cx;
        const dy = py + rect.height / 2 - cy;
        const r = Math.sqrt(dx * dx + dy * dy) || 1;
        const theta = Math.atan2(dy, dx);

        newParticles.push({
          id: `word-${idx}-char-${charIdx}`,
          type: 'word',
          text: char,
          x: px,
          y: py,
          targetX: px,
          targetY: py,
          width: Math.max(charWidth, 12),
          height: rect.height,
          r,
          theta,
          vx: 0,
          vy: 0,
          angle: 0,
          va: 0,
          hit: true,
        });
      });
    });

    // Measure buttons and split into individual character particles
    const btnEls = containerRef.current.querySelectorAll('.tsunami-btn');
    btnEls.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      const buttonTexts = [
        "Sanskari One",
        "Latina Baddie",
        "Mr Grey",
        "The Achiever Sports Person",
        "Anyone Except My Ex"
      ];
      const buttonText = buttonTexts[idx] || el.innerText;
      const letters = buttonText.split('');
      const N = letters.length;
      const charWidth = rect.width / N;

      letters.forEach((char, charIdx) => {
        if (char === ' ' || char === '\n' || char === '\r') return; // Skip spaces
        const px = rect.left - parentRect.left + charIdx * charWidth;
        const py = rect.top - parentRect.top;

        const dx = px + charWidth / 2 - cx;
        const dy = py + rect.height / 2 - cy;
        const r = Math.sqrt(dx * dx + dy * dy) || 1;
        const theta = Math.atan2(dy, dx);

        newParticles.push({
          id: `btn-${idx}-char-${charIdx}`,
          type: 'btn',
          text: char,
          x: px,
          y: py,
          targetX: px,
          targetY: py,
          width: Math.max(charWidth, 12),
          height: rect.height,
          r,
          theta,
          vx: 0,
          vy: 0,
          angle: 0,
          va: 0,
          hit: true,
        });
      });
    });

    // Initialize tornado wind debris
    const debris = [];
    const colors = ['#ff003c', '#00f0ff', '#ffffff', '#a855f7'];
    for (let i = 0; i < 110; i++) {
      debris.push({
        y: Math.random() * parentRect.height,
        r: Math.random() * 220 + 10,
        theta: Math.random() * Math.PI * 2,
        size: Math.random() * 3 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    tornadoParticlesRef.current = debris;

    particlesRef.current = newParticles;
    setParticles(newParticles);
    setPuzzleState('sucking');

    if (containerRef.current) {
      containerRef.current.classList.add('screamer-shake');
      setTimeout(() => {
        if (containerRef.current) containerRef.current.classList.remove('screamer-shake');
      }, 600);
    }

    // Phase 1: Vortex Suction for 1.8 seconds, then trigger Explosion Scatter!
    phaseTimerRef.current = setTimeout(() => {
      playGlassShatter();
      playBassDrop();

      if (containerRef.current) {
        containerRef.current.classList.add('screamer-shake');
        setTimeout(() => {
          if (containerRef.current) containerRef.current.classList.remove('screamer-shake');
        }, 600);
      }

      setPuzzleState('chasing');

      // Explode letters outwards dynamically - elegant, slower scatter!
      particlesRef.current = particlesRef.current.map(p => {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 6; // 6px to 11px per frame - graceful kinetic burst!
        return {
          ...p,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          va: (Math.random() - 0.5) * 0.06, // Smooth, slow elegant spin
        };
      });

      // Spawn massive explosion sparkles
      for (let i = 0; i < 50; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 16 + 5;
        sparksRef.current.push({
          x: parentRect.width / 2,
          y: parentRect.height / 2,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 4 + 1.5,
          color: Math.random() < 0.5 ? '#ff003c' : '#00f0ff',
          alpha: 1.0,
          decay: Math.random() * 0.02 + 0.015,
        });
      }

      // Start 5-second countdown chaser clock
      let currentVal = 5.0;
      setCountdown(5.0);
      countdownIntervalRef.current = setInterval(() => {
        currentVal -= 0.1;
        if (currentVal <= 0) {
          clearInterval(countdownIntervalRef.current);
          setCountdown(0.0);
          triggerSuccessTransition();
        } else {
          setCountdown(currentVal);
        }
      }, 100);

    }, 1800);
  };

  const triggerSuccessTransition = () => {
    setPuzzleState('solved');
    playGlitch();
    stopTornado();

    if (containerRef.current) {
      containerRef.current.classList.add('screamer-shake');
    }

    setTimeout(() => {
      if (containerRef.current) containerRef.current.classList.remove('screamer-shake');
      setPreShatterState('passweird_intro');
    }, 1200);
  };

  // High-performance physics 60fps canvas & absolute elements loop
  useEffect(() => {
    if (puzzleState === 'not_started') return;

    let active = true;
    const canvas = tsunamiCanvasRef.current;
    if (!canvas) return;

    const w = containerRef.current.clientWidth;
    const h = containerRef.current.clientHeight;

    const dpr = Math.min(window.devicePixelRatio, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    const cx = w / 2;
    const cy = h / 2;

    const updatePhysics = () => {
      if (!active) return;

      ctx.clearRect(0, 0, w, h);

      // Deep dark gradient storm backdrop
      const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
      bgGrad.addColorStop(0, '#020006');
      bgGrad.addColorStop(0.5, '#05010b');
      bgGrad.addColorStop(1, '#000000');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Render Cyclone tornado visual funnel in center
      if (puzzleState === 'sucking' || puzzleState === 'chasing') {
        const time = Date.now();

        ctx.save();
        // Dynamic funnel swaying path center
        const swayCenter = (y) => {
          return cx + Math.sin(y * 0.005 + time * 0.015) * 45;
        };

        // Draw multiple layered wobbly storm rings
        for (let y = -40; y <= h + 40; y += 18) {
          const tcx = swayCenter(y);
          const funnelRadius = 25 + (y / h) * 190;

          const swirlSpeed = time * 0.006 + (y * 0.008);
          const x1 = tcx + Math.cos(swirlSpeed) * funnelRadius;
          const x2 = tcx + Math.cos(swirlSpeed + Math.PI) * funnelRadius;

          ctx.beginPath();
          ctx.moveTo(x1, y);
          ctx.lineTo(x2, y);
          ctx.strokeStyle = y % 2 === 0 ? 'rgba(255, 0, 60, 0.12)' : 'rgba(0, 240, 255, 0.12)';
          ctx.lineWidth = Math.random() * 3 + 1;
          ctx.stroke();
        }
        ctx.restore();

        // Update and render tornado cyclone debris wind particles
        tornadoParticlesRef.current.forEach(p => {
          p.theta += 0.14;
          p.y -= 4;

          if (p.y < -30) {
            p.y = h + 30;
            p.r = Math.random() * 200 + 10;
          }

          const tcx = swayCenter(p.y);
          const funnelRadius = 20 + (p.y / h) * 160;
          const px = tcx + Math.cos(p.theta) * (funnelRadius + p.r * 0.1);

          ctx.save();
          ctx.shadowBlur = 6;
          ctx.shadowColor = p.color;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(px, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }

      // Sparks (Explosion debris)
      sparksRef.current.forEach((s, idx) => {
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.95;
        s.vy *= 0.95;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparksRef.current.splice(idx, 1);
          return;
        }

        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.shadowBlur = 8;
        ctx.shadowColor = s.color;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Update physical elements coordinates
      particlesRef.current.forEach(p => {
        if (puzzleState === 'sucking') {
          p.r *= 0.948;
          p.theta += 0.08;

          const tcx = cx + Math.sin(cy * 0.005 + Date.now() * 0.015) * 45;
          const tcy = cy;

          p.x = tcx + p.r * Math.cos(p.theta) - p.width / 2;
          p.y = tcy + p.r * Math.sin(p.theta) - p.height / 2;
          p.angle += 0.04;
        }
        else if (puzzleState === 'chasing') {
          p.vy += 0.02; // Ultra-low gravity for elegant space-float effect

          p.vx *= 0.965; // Soft damping
          p.vy *= 0.965;
          p.va *= 0.98;

          // ESCAPING REPULSION FORCE: letters fly away from mouse gracefully!
          const px = p.x + p.width / 2;
          const py = p.y + p.height / 2;
          const dx = px - mouseRef.current.x;
          const dy = py - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 220) {
            const push = (220 - dist) * 1.5;
            p.vx += (dx / dist) * push * 0.09;
            p.vy += (dy / dist) * push * 0.09;
            p.va += (dx > 0 ? 0.005 : -0.005); // Elegant slow hover-spin
          }

          p.x += p.vx;
          p.y += p.vy;
          p.angle += p.va;

          // Screen bounds bouncing
          const buffer = 15;
          if (p.x < buffer) { p.x = buffer; p.vx *= -0.65; }
          if (p.x > w - p.width - buffer) { p.x = w - p.width - buffer; p.vx *= -0.65; }
          if (p.y < buffer) { p.y = buffer; p.vy *= -0.65; }
          if (p.y > h - p.height - buffer) { p.y = h - p.height - buffer; p.vy *= -0.65; }
        }

        const el = document.getElementById(p.id);
        if (el) {
          el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) rotate(${p.angle}rad)`;
        }
      });

      if (active) {
        tsunamiAnimationFrameRef.current = requestAnimationFrame(updatePhysics);
      }
    };

    tsunamiAnimationFrameRef.current = requestAnimationFrame(updatePhysics);

    return () => {
      active = false;
      if (tsunamiAnimationFrameRef.current) cancelAnimationFrame(tsunamiAnimationFrameRef.current);
    };
  }, [puzzleState]);

  // Pointer position tracker
  useEffect(() => {
    const handleGlobalPointerMove = (e) => {
      if (puzzleState !== 'chasing') return;

      const parentRect = containerRef.current?.getBoundingClientRect();
      if (!parentRect) return;

      const clientX = e.clientX || (e.touches && e.touches[0]?.clientX) || 0;
      const clientY = e.clientY || (e.touches && e.touches[0]?.clientY) || 0;

      mouseRef.current = {
        x: clientX - parentRect.left,
        y: clientY - parentRect.top
      };
    };

    window.addEventListener('mousemove', handleGlobalPointerMove);
    window.addEventListener('touchmove', handleGlobalPointerMove);

    return () => {
      window.removeEventListener('mousemove', handleGlobalPointerMove);
      window.removeEventListener('touchmove', handleGlobalPointerMove);
    };
  }, [puzzleState]);

  useEffect(() => {
    return () => {
      if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
      if (phaseTimerRef.current) clearTimeout(phaseTimerRef.current);
      stopTornado();
      stopCatBounce();
      stopRoastAudio();
    };
  }, []);

  // --- PASSWEIRD STATE MACHINE & INTERACTIVE CURSOR TRACKING ---
  const [preShatterState, setPreShatterState] = useState('question'); // 'question', 'passweird_intro', 'passweird_spiral'
  const cursorRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  useEffect(() => {
    const trackCursor = (e) => {
      cursorRef.current = { x: e.clientX, y: e.clientY };
    };
    const trackTouch = (e) => {
      if (e.touches && e.touches[0]) {
        cursorRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };
    window.addEventListener('mousemove', trackCursor);
    window.addEventListener('touchmove', trackTouch);
    return () => {
      window.removeEventListener('mousemove', trackCursor);
      window.removeEventListener('touchmove', trackTouch);
    };
  }, []);

  useEffect(() => {
    // Play subtle heartbeat pulses periodically before shatter
    const hbInterval = setInterval(() => {
      if (!isShattered && preShatterState === 'question') {
        playHeartbeat();
      }
    }, 2200);

    return () => {
      clearInterval(hbInterval);
      if (animationFrameIdRef.current) cancelAnimationFrame(animationFrameIdRef.current);
    };
  }, [isShattered, preShatterState]);

  // Timed transitions for spiral screen slides and shatter trigger
  useEffect(() => {
    if (preShatterState === 'passweird_spiral') {
      setSpiralSlide(0);
      playRoastAudio();

      // Select a random roast from our ultra-brutal configuration pool!
      const randIndex = Math.floor(Math.random() * ROASTS.length);
      setActiveRoastIndex(randIndex);

      // Transition to slide 1 after 2.2 seconds
      const slide1Timer = setTimeout(() => {
        setSpiralSlide(1);
        playGlitch();
      }, 2200);

      // Transition to slide 2 after 4.4 seconds
      const slide2Timer = setTimeout(() => {
        setSpiralSlide(2);
        playGlitch();
      }, 4400);

      // Trigger shatter after 6.6 seconds
      const shatterTimer = setTimeout(() => {
        const simulatedEvent = {
          clientX: cursorRef.current.x,
          clientY: cursorRef.current.y
        };
        triggerShatter(simulatedEvent);
      }, 6600);

      return () => {
        clearTimeout(slide1Timer);
        clearTimeout(slide2Timer);
        clearTimeout(shatterTimer);
      };
    }
  }, [preShatterState]);

  // Spiral generation algorithm
  const generateSpiralPath = () => {
    let path = "M 100 100";
    for (let i = 0; i < 200; i++) {
      const angle = 0.15 * i;
      const r = 1 + 0.45 * i;
      const x = 100 + r * Math.cos(angle);
      const y = 100 + r * Math.sin(angle);
      path += ` L ${x} ${y}`;
    }
    return path;
  };

  // --- DRAW STATIC UI TEXTURES ON CANVAS BEFORE IMPACT ---
  const drawScreenToCanvas = (ctx, w, h) => {
    if (bg2ImageRef.current) {
      // Draw the beautiful 2nd background image onto the canvas before shattering it!
      ctx.drawImage(bg2ImageRef.current, 0, 0, w, h);

      // Draw the active Slide 2 Card ("LIFE ALREADY DID") on top so it shatters beautifully!
      ctx.save();

      const cardW = Math.min(w * 0.9, 580);
      const cardH = 140;
      const cardX = w / 2 - cardW / 2;
      const cardY = 80;

      // Draw shadow first
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.roundRect(cardX + 8, cardY + 8, cardW, cardH, 16);
      ctx.fill();

      // Draw main card body
      ctx.fillStyle = '#000000';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, 16);
      ctx.fill();
      ctx.stroke();

      // Write Text dynamically based on activeRoastIndex!
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const line1Text = ROASTS[activeRoastIndex].slide2.line1;
      const line2Text = ROASTS[activeRoastIndex].slide2.line2;

      // Line 1: White with Neon Crimson shadow stroke
      ctx.font = '900 italic 28px sans-serif';
      ctx.strokeStyle = '#ff003c';
      ctx.lineWidth = 3;
      ctx.strokeText(line1Text, w / 2, cardY + cardH / 2 - 22);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(line1Text, w / 2, cardY + cardH / 2 - 22);

      // Line 2: Neon Crimson
      ctx.font = '900 italic 24px sans-serif';
      ctx.fillStyle = '#ff003c';
      ctx.fillText(line2Text, w / 2, cardY + cardH / 2 + 22);

      ctx.restore();
    } else {
      ctx.fillStyle = '#00ff66'; // Match the passweird toxic green background exactly
      ctx.fillRect(0, 0, w, h);

      // 1. Draw background collage items in dark green multiply overlay
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.12)';
      ctx.font = '70px sans-serif';
      ctx.fillText("👁️", w * 0.1, h * 0.15);
      ctx.fillText("🤡", w * 0.85, h * 0.12);
      ctx.fillText("🍔", w * 0.75, h * 0.78);
      ctx.fillText("🌭", w * 0.15, h * 0.82);
      ctx.fillText("🚩", w * 0.5, h * 0.08);
      ctx.restore();

      // 2. Draw Archimedean Spiral in the center
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 6;
      ctx.beginPath();
      let r = 1;
      let angle = 0;
      ctx.moveTo(0, 0);
      for (let i = 0; i < 200; i++) {
        angle = 0.15 * i;
        r = 1 + 0.45 * i;
        ctx.lineTo(r * Math.cos(angle), r * Math.sin(angle));
      }
      ctx.stroke();
      ctx.restore();

      // 3. Draw Grey Fluffy Alien Cat in the bottom-left corner
      ctx.save();
      ctx.fillStyle = '#4b5563';
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(80, h - 80, 60, 50, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Glowing Green Eyes
      ctx.fillStyle = '#00ff00';
      ctx.beginPath();
      ctx.ellipse(60, h - 90, 15, 8, -Math.PI / 12, 0, Math.PI * 2);
      ctx.ellipse(100, h - 90, 15, 8, Math.PI / 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // 4. Draw Bold Outline dropped headline text
      ctx.save();
      ctx.fillStyle = '#000000';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 6;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 32px sans-serif';

      // First line
      ctx.strokeText("JUST PLAYING WITH YOU,", w / 2, 80);
      ctx.fillText("JUST PLAYING WITH YOU,", w / 2, 80);

      // Second line
      ctx.fillStyle = '#ff003c';
      ctx.font = 'bold 26px sans-serif';
      ctx.strokeText("LIKE YOUR EX DID.", w / 2, 130);
      ctx.fillText("LIKE YOUR EX DID.", w / 2, 130);
      ctx.restore();
    }
  };

  // --- TRIGGER GLASS CRACK & SCREEN SHATTER TRANSITION ---
  const triggerShatter = (e, optionIdx) => {
    if (isShattered) return;

    // Play sounds
    playBassDrop();
    playGlassShatter();
    playGlitch();
    stopRoastAudio();

    // Track click coordinates for impact epicenter
    const clientX = e.clientX || window.innerWidth / 2;
    const clientY = e.clientY || window.innerHeight / 2;

    const w = window.innerWidth;
    const h = window.innerHeight;
    canvasSizeRef.current = { width: w, height: h };

    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set canvas sizes for high-DPI screens
    const dpr = Math.min(window.devicePixelRatio, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    // Render screen texture to canvas
    drawScreenToCanvas(ctx, w, h);

    // Create Offscreen Texture Canvas to sample pixel areas for shards
    const offscreenCanvas = document.createElement('canvas');
    offscreenCanvas.width = w * dpr;
    offscreenCanvas.height = h * dpr;
    const offscreenCtx = offscreenCanvas.getContext('2d');
    offscreenCtx.drawImage(canvas, 0, 0);

    // Slicing polygons (radial glass fracture mesh)
    const shards = [];
    const impactX = clientX;
    const impactY = clientY;

    // Radius rings for fracture grid
    const rings = [0, 65, 180, 360, 700, 1300];
    const ringSegments = [1, 8, 12, 16, 16, 10];

    const vertices = [];
    for (let i = 0; i < rings.length; i++) {
      const r = rings[i];
      const segments = ringSegments[i];
      const ringVerts = [];

      for (let j = 0; j < segments; j++) {
        if (i === 0) {
          // Epicenter of fracture
          ringVerts.push({ x: impactX, y: impactY });
        } else {
          const angleNoise = (Math.random() * 0.16 - 0.08);
          const theta = (j / segments) * Math.PI * 2 + angleNoise;
          const radialNoise = 0.88 + Math.random() * 0.24;
          const rx = impactX + Math.cos(theta) * r * radialNoise;
          const ry = impactY + Math.sin(theta) * r * radialNoise;
          ringVerts.push({ x: rx, y: ry });
        }
      }
      vertices.push(ringVerts);
    }

    // Connect vertices into irregular convex shards
    for (let i = 0; i < vertices.length - 1; i++) {
      const segments = vertices[i].length;
      const nextSegments = vertices[i + 1].length;

      for (let j = 0; j < nextSegments; j++) {
        let poly = [];

        if (i === 0) {
          // Center triangles
          poly.push(vertices[0][0]);
          poly.push(vertices[1][j]);
          poly.push(vertices[1][(j + 1) % segments]);
        } else {
          // Trapezoids/Quadrilaterals
          const p1 = vertices[i][j % segments];
          const p2 = vertices[i][(j + 1) % segments];
          const p3 = vertices[i + 1][(j + 1) % nextSegments];
          const p4 = vertices[i + 1][j % nextSegments];
          poly.push(p1, p2, p3, p4);
        }

        // Calculate center of mass of the shard polygon
        let cx = 0, cy = 0;
        poly.forEach(p => { cx += p.x; cy += p.y; });
        cx /= poly.length;
        cy /= poly.length;

        // Check if center falls near screen boundaries or is visible
        if (cx < -200 || cx > w + 200 || cy < -200 || cy > h + 200) continue;

        // Create local shape vertices relative to the center of mass
        const localPoints = poly.map(p => ({ x: p.x - cx, y: p.y - cy }));

        // Shard physics model
        const dx = cx - impactX;
        const dy = cy - impactY;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;

        // Dynamic explosion blast vector
        const pushForce = Math.max(2.0, 16.5 - dist * 0.016) * (0.8 + Math.random() * 0.4);
        const vx = (dx / dist) * pushForce;
        const vy = (dy / dist) * pushForce - 4.2; // Add vertical burst vector
        const angularVelocity = (Math.random() - 0.5) * 0.22;

        shards.push({
          localPoints,
          uvPoints: poly,
          centerX: cx,
          centerY: cy,
          x: cx,
          y: cy,
          vx,
          vy,
          angle: 0,
          angularVelocity,
          mass: dist + 50,
          isDestroyed: false,
          isDragged: false
        });
      }
    }

    shardsRef.current = shards;
    setIsShattered(true);

    // Shake the main container viewport violently
    if (containerRef.current) {
      containerRef.current.classList.add('screamer-shake');
      setTimeout(() => {
        if (containerRef.current) containerRef.current.classList.remove('screamer-shake');
      }, 550);
    }

    // --- PHYSICS TICK AND tumble LOOP ---
    const runPhysicsTick = () => {
      ctx.clearRect(0, 0, w, h);

      // Render dark background crack lines
      ctx.strokeStyle = 'rgba(255, 0, 60, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let k = 0; k < 12; k++) {
        ctx.moveTo(impactX, impactY);
        const theta = (k / 12) * Math.PI * 2;
        const rx = impactX + Math.cos(theta) * (w + h);
        const ry = impactY + Math.sin(theta) * (w + h);
        ctx.lineTo(rx, ry);
      }
      ctx.stroke();

      let activeShards = 0;

      shardsRef.current.forEach(shard => {
        if (shard.isDestroyed) return;

        activeShards++;

        // 1. UPDATE PHYSICAL POSITION AND Inertia
        if (shard.isDragged) {
          // Align velocity during drag state
          shard.vx = (pointerPosRef.current.x - prevPointerPosRef.current.x) * 0.35;
          shard.vy = (pointerPosRef.current.y - prevPointerPosRef.current.y) * 0.35;

          shard.x = pointerPosRef.current.x - pointerOffsetRef.current.x;
          shard.y = pointerPosRef.current.y - pointerOffsetRef.current.y;
          shard.angle += shard.vx * 0.015;
        } else {
          // Apply standard physical vectors: Gravity, Drag, and Inertia
          shard.vy += 0.38; // gravity vector
          shard.vx *= 0.985; // air friction
          shard.vy *= 0.985;

          shard.x += shard.vx;
          shard.y += shard.vy;
          shard.angle += shard.angularVelocity;

          // Elastic boundary bounces
          if (shard.x < 15 && shard.vx < 0) {
            shard.vx *= -0.55;
            shard.angularVelocity = -shard.angularVelocity;
          }
          if (shard.x > w - 15 && shard.vx > 0) {
            shard.vx *= -0.55;
            shard.angularVelocity = -shard.angularVelocity;
          }

          // Off-screen boundaries
          if (shard.y > h + 220) {
            shard.isDestroyed = true;
          }
        }

        // 2. TEXTURE MAPPING & POLISHED RENDERING
        ctx.save();
        ctx.translate(shard.x, shard.y);
        ctx.rotate(shard.angle);

        ctx.beginPath();
        ctx.moveTo(shard.localPoints[0].x, shard.localPoints[0].y);
        for (let k = 1; k < shard.localPoints.length; k++) {
          ctx.lineTo(shard.localPoints[k].x, shard.localPoints[k].y);
        }
        ctx.closePath();

        // High-contrast neon backing outlines around flying shards
        ctx.strokeStyle = 'rgba(255, 0, 60, 0.4)';
        ctx.lineWidth = 1.0;
        ctx.stroke();

        ctx.clip();

        // Draw offscreen sampled canvas section inside polygon
        ctx.drawImage(
          offscreenCanvas,
          0, 0, w * dpr, h * dpr,
          -shard.centerX, -shard.centerY, w, h
        );

        ctx.restore();
      });

      // Track pointer history coordinates to capture drag momentum
      prevPointerPosRef.current = { ...pointerPosRef.current };

      if (activeShards > 0) {
        animationFrameIdRef.current = requestAnimationFrame(runPhysicsTick);
      }
    };

    animationFrameIdRef.current = requestAnimationFrame(runPhysicsTick);

    // --- TIMED TRANSITION FADE SEQUENCE ---
    // Start fading out canvas after 4.5 seconds of play time
    setTimeout(() => {
      setFadeCanvas(true);
    }, 4500);

    // Cleanly unmount canvas layer after 6 seconds
    setTimeout(() => {
      setRemoveCanvas(true);
    }, 6000);
  };

  // --- SCREEN SHARD CLICK-AND-DRAG INTERACTION (Ray-Casting Check) ---
  const checkPointerInteraction = (clientX, clientY, isStart) => {
    pointerPosRef.current = { x: clientX, y: clientY };

    if (isStart) {
      prevPointerPosRef.current = { x: clientX, y: clientY };

      // Loop backwards to check top-most shards first (Z-index simulation)
      for (let i = shardsRef.current.length - 1; i >= 0; i--) {
        const shard = shardsRef.current[i];
        if (shard.isDestroyed) continue;

        // Transform pointer coordinates back into shard's local unrotated coordinate space
        const dx = clientX - shard.x;
        const dy = clientY - shard.y;

        const cos = Math.cos(-shard.angle);
        const sin = Math.sin(-shard.angle);
        const lx = dx * cos - dy * sin;
        const ly = dx * sin + dy * cos;

        // Ray-Casting Point-in-Polygon intersection check
        let inside = false;
        const pts = shard.localPoints;
        for (let k = 0, j = pts.length - 1; k < pts.length; j = k++) {
          const xi = pts[k].x, yi = pts[k].y;
          const xj = pts[j].x, yj = pts[j].y;
          const intersect = ((yi > ly) !== (yj > ly)) &&
            (lx < (xj - xi) * (ly - yi) / (yj - yi) + xi);
          if (intersect) inside = !inside;
        }

        if (inside) {
          draggedShardRef.current = shard;
          shard.isDragged = true;
          shard.vx = 0;
          shard.vy = 0;
          pointerOffsetRef.current = { x: clientX - shard.x, y: clientY - shard.y };
          break;
        }
      }
    } else {
      // Mouse dragging update
      if (draggedShardRef.current) {
        draggedShardRef.current.vx = 0;
        draggedShardRef.current.vy = 0;
      }
    }
  };

  const handlePointerRelease = () => {
    if (draggedShardRef.current) {
      draggedShardRef.current.isDragged = false;
      // Inherit throw velocity vector with micro-damping
      draggedShardRef.current.vx = (pointerPosRef.current.x - prevPointerPosRef.current.x) * 0.45;
      draggedShardRef.current.vy = (pointerPosRef.current.y - prevPointerPosRef.current.y) * 0.45;

      draggedShardRef.current = null;
    }
  };

  // --- MOUSE EVENT BINDINGS ---
  const handleMouseDown = (e) => checkPointerInteraction(e.clientX, e.clientY, true);
  const handleMouseMove = (e) => checkPointerInteraction(e.clientX, e.clientY, false);
  const handleMouseUp = () => handlePointerRelease();

  // --- TOUCH EVENT BINDINGS (Mobile support) ---
  const handleTouchStart = (e) => {
    if (e.touches && e.touches[0]) {
      checkPointerInteraction(e.touches[0].clientX, e.touches[0].clientY, true);
    }
  };
  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      checkPointerInteraction(e.touches[0].clientX, e.touches[0].clientY, false);
    }
  };
  const handleTouchEnd = () => handlePointerRelease();

  return (
    <div
      className={`relative w-full h-screen overflow-hidden bg-black ${isShattered ? '' : 'crt-flicker'}`}
      ref={containerRef}
    >
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
          10% { opacity: 0.15; }
          90% { opacity: 0.15; }
          100% { transform: translateY(-10vh) rotate(360deg); opacity: 0; }
        }
        .animate-float-up {
          animation: floatUp 8s linear infinite;
        }
        @keyframes fadeInSlideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-slide-down {
          animation: fadeInSlideDown 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in-scale {
          animation: fadeInScale 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-pop-in {
          animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        @keyframes elasticDrop {
          0% { transform: translateY(-200px); opacity: 0; }
          60% { transform: translateY(10px); opacity: 1; }
          80% { transform: translateY(-5px); }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-elastic-drop {
          animation: elasticDrop 0.8s cubic-bezier(0.25, 1, 0.50, 1) forwards;
        }
        @keyframes welcomeIn {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-welcome {
          animation: welcomeIn 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          animation-delay: 0.5s;
        }
      `}</style>

      {/* 1. Underlying Welcome content revealed in real-time behind the broken canvas walls */}
      {isShattered && (
        <div 
          className="absolute top-0 left-0 w-full h-full z-0 flex flex-col items-center justify-center bg-black px-6 text-center overflow-hidden cursor-crosshair select-none"
          onMouseMove={(e) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
            if (!isCatBounceActive) {
              setIsCatBounceActive(true);
              initBouncingCats();
            }
          }}
          onTouchMove={(e) => {
            if (e.touches && e.touches[0]) {
              mouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
              if (!isCatBounceActive) {
                setIsCatBounceActive(true);
                initBouncingCats();
              }
            }
          }}
          onMouseUp={handleCatRelease}
          onTouchEnd={handleCatRelease}
        >
          {/* Main welcome screen layout in the background */}
          <div className={`z-10 space-y-6 max-w-2xl animate-welcome flex flex-col items-center pointer-events-none select-none transition-opacity duration-500 ${isCatBounceActive ? 'opacity-25' : 'opacity-100'}`}>
            <h1 className="text-5xl md:text-7xl font-extrabold text-[#ff003c] red-glow tracking-tighter uppercase font-syne animate-pulse">
              YOU ARE IN BRAINLAG.
            </h1>
            <p className="text-lg md:text-2xl text-gray-300 font-mono tracking-wider">
              Here's ur match. The ultimate toxic love experience.
            </p>
            <div className="text-7xl mt-2 filter drop-shadow-[0_0_15px_rgba(255,0,0,0.8)]">🚩</div>
            
            {/* The white prompt text requested by user */}
            {!isCatBounceActive && (
              <p className="mt-8 text-white font-mono text-xs md:text-sm uppercase tracking-widest leading-none font-bold animate-pulse">
                move ur cursor ,ur match is almost ready.
              </p>
            )}
          </div>

          {/* Underlay glow grid */}
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,0,60,0.08)_0%,transparent_80%)] pointer-events-none" />

          {/* Bouncing Cats Overlay Nodes */}
          {isCatBounceActive && bouncingCats.map((cat) => (
            <div
              key={cat.id}
              ref={el => catElementsRef.current[cat.id] = el}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: `${cat.w}px`,
                height: `${cat.h}px`,
                touchAction: 'none',
                zIndex: 30,
                cursor: dragActiveCatIdRef.current === cat.id ? 'grabbing' : 'grab',
                willChange: 'transform'
              }}
              onMouseDown={(e) => handleCatGrab(cat.id, e)}
              onTouchStart={(e) => handleCatGrab(cat.id, e)}
              className="filter drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)] active:scale-105 transition-transform duration-100"
            >
              {/* Parameterized Alien Cat SVG illustration */}
              <BouncingCatSVG color={cat.color} eyeColor={cat.eyeColor} />
            </div>
          ))}

          {/* Glitchy "CAT BOUNCE" red launch button (exactly like make cats bounce on cat-bounce.com!) */}
          {isCatBounceActive && (
            <button
              onClick={triggerCatBounceButton}
              className="absolute bottom-8 z-40 px-8 py-4 bg-gradient-to-r from-[#ff003c] to-[#990024] hover:from-[#ff3366] hover:to-[#cc0030] text-white font-mono text-sm uppercase tracking-widest font-black rounded-full border border-white/20 hover:border-white/40 shadow-[0_0_20px_rgba(255,0,60,0.4)] hover:shadow-[0_0_35px_rgba(255,0,60,0.6)] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              CAT BOUNCE 🚩
            </button>
          )}
        </div>
      )}

      {/* 2. Interactive Shatter Physics Canvas overlay */}
      {!removeCanvas && (
        <canvas
          ref={canvasRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${isShattered ? 'z-40 pointer-events-auto' : 'pointer-events-none z-0'
            } ${isShattered && !fadeCanvas ? 'opacity-100' : 'opacity-0'}`}
        />
      )}

      {/* 3. High-fidelity HTML partner questionnaire screen before shatter */}
      {!isShattered && (
        <div className="absolute top-0 left-0 w-full h-full z-10 flex flex-col items-center justify-center overflow-hidden">
          {preShatterState === 'question' && (
            <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center bg-black px-6 text-center">
              {/* 1. Volumetric Tornado storm canvas overlay */}
              {puzzleState !== 'not_started' && (
                <canvas
                  ref={tsunamiCanvasRef}
                  className="absolute inset-0 w-full h-full z-10 pointer-events-none"
                />
              )}

              {/* 2. HUD Warning Banner & Countdown */}
              {puzzleState !== 'not_started' && (
                <div className="absolute top-6 inset-x-6 z-40 flex flex-col items-center pointer-events-none select-none">
                  {/* Flashing alert banner */}
                  <div className="px-6 py-3 bg-red-950/80 border border-red-500 rounded-xl shadow-[0_0_15px_rgba(239,68,68,0.3)] max-w-xl text-center space-y-1 animate-pulse">
                    <h2 className="text-red-500 font-mono font-extrabold text-sm md:text-base uppercase tracking-widest">
                      ALERT: DELUSIONAL DATING EXPECTATIONS DETECTED
                    </h2>
                    <p className="text-gray-300 font-sans text-xs md:text-sm">
                      Your options are literally running away from you! Just like your ex did! (Please seek therapy immediately)
                    </p>
                  </div>

                  {/* Force recovery tick countdown */}
                  <div className="mt-4 bg-black/80 border border-[#ff003c] px-6 py-2 rounded-xl shadow-[0_0_15px_rgba(255,0,60,0.25)] animate-bounce">
                    <span className="text-gray-400 font-mono text-xs uppercase mr-2">SETTLING FOR THE BARE MINIMUM IN:</span>
                    <span className="text-[#ff003c] font-mono text-sm font-black animate-pulse">
                      {countdown.toFixed(1)}s
                    </span>
                  </div>
                </div>
              )}

              {/* 3. Floating red flag decors backdrop */}
              {puzzleState === 'not_started' && [...Array(12)].map((_, i) => {
                const left = `${Math.random() * 100}%`;
                const delay = `${Math.random() * 5}s`;
                const duration = `${Math.random() * 6 + 6}s`;
                return (
                  <div
                    key={i}
                    className="absolute text-4xl opacity-15 pointer-events-none z-0 animate-float-up"
                    style={{
                      left,
                      animationDelay: delay,
                      animationDuration: duration,
                    }}
                  >
                    🚩
                  </div>
                );
              })}

              {/* 4. Text and button layouts */}
              {puzzleState === 'not_started' ? (
                <div className="z-10 space-y-12 max-w-5xl px-4 flex flex-col items-center">
                  {/* Clean Upgraded Word Quest Header */}
                  <div className="flex flex-col items-center select-none text-center">
                    <h1 className="flex flex-row flex-wrap justify-center items-center text-3xl md:text-5xl font-black uppercase font-syne select-none leading-relaxed pb-2">
                      {["WHAT", "TYPE", "ARE", "U", "LOOKING", "FOR?"].map((word, idx) => (
                        <span
                          key={idx}
                          className="tsunami-word inline-block select-none text-[#ff3366] red-glow hover:text-white transition-colors duration-200 font-extrabold tracking-wide"
                          style={{ margin: '0 24px 12px 24px' }}
                        >
                          {word}
                        </span>
                      ))}
                    </h1>
                  </div>

                  {/* Vertically Spaced Simple Option Menu Stack */}
                  <div
                    className="flex flex-col items-center justify-center max-w-xl w-full px-6 animate-fade-in-scale"
                    style={{ gap: '22px' }}
                  >
                    {[
                      "Sanskari One",
                      "Latina Baddie",
                      "Mr Grey",
                      "The Achiever Sports Person",
                      "Anyone Except My Ex"
                    ].map((option, idx) => (
                      <button
                        key={idx}
                        onMouseEnter={triggerTsunami}
                        onTouchStart={triggerTsunami}
                        onClick={() => {
                          playBassDrop();
                          setPreShatterState('passweird_intro');
                        }}
                        className="tsunami-btn w-full max-w-md px-6 py-5 bg-gradient-to-r from-[#180509] via-[#0d0104] to-[#120005] border border-[#ff003c]/35 text-[#ff3366] font-mono uppercase tracking-widest hover:border-[#ff003c] hover:text-white hover:shadow-[0_0_25px_rgba(255,0,60,0.35)] transition-all duration-300 backdrop-blur-md font-black rounded-xl cursor-pointer z-20 text-center relative group overflow-hidden flex items-center justify-center"
                      >
                        {/* Glow overlay */}
                        <div className="absolute inset-0 bg-gradient-to-r from-[#ff003c]/5 to-[#00f0ff]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                        {/* Centered Option Text */}
                        <span className="relative z-10 text-xs md:text-sm tracking-widest font-black">
                          {option}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0 w-full h-full overflow-hidden select-none">
                  {/* Floating particles that zoom and fly away from mouse */}
                  {particles.map(p => {
                    const isWord = p.type === 'word';
                    return (
                      <div
                        id={p.id}
                        key={p.id}
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          width: `${p.width}px`,
                          height: `${p.height}px`,
                          touchAction: 'none',
                          cursor: 'grab',
                          zIndex: 30,
                        }}
                        className="will-change-transform flex items-center justify-center"
                      >
                        {isWord ? (
                          <span className="font-mono font-black uppercase select-none text-3xl md:text-5xl text-[#ff3366] red-glow tracking-normal leading-none pointer-events-none">
                            {p.text}
                          </span>
                        ) : (
                          <span className="font-mono font-black uppercase select-none text-2xl md:text-4xl text-[#00f0ff] filter drop-shadow-[0_0_8px_#00f0ff] tracking-normal leading-none pointer-events-none">
                            {p.text}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {preShatterState === 'passweird_intro' && (
            <div
              className="absolute top-0 left-0 w-full h-full flex items-center justify-center p-6 cursor-default bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: "url('./bg_1.jpg')"
              }}
            >
              {/* Typewriter Card Modal */}
              <div
                className="relative select-none text-center animate-pop-in z-10"
                style={{
                  backgroundColor: '#fbfaf7',
                  border: '6px solid black',
                  padding: '2.5rem',
                  maxWidth: '36rem',
                  width: '100%',
                  borderRadius: '1.25rem',
                  boxShadow: '8px 8px 0px 0px #000000',
                  color: 'black'
                }}
              >
                <h2
                  className="text-3xl font-extrabold uppercase tracking-wide text-left"
                  style={{
                    color: 'black',
                    fontFamily: '"Space Grotesk", sans-serif',
                    borderBottom: '4px solid black',
                    paddingBottom: '0.5rem',
                    fontWeight: '800'
                  }}
                >
                  WELCOME,
                </h2>
                <div
                  className="mt-6 text-left leading-relaxed"
                  style={{
                    color: 'black',
                    fontFamily: '"Space Grotesk", sans-serif',
                    fontSize: '1.125rem'
                  }}
                >
                  <p>
                    This website will find for you a partner that is not only <span className="underline decoration-wavy decoration-red-500">perfect*</span>, but also <span className="font-bold">so utterly toxic</span> that not even the most hardened therapist, ex-lover, or jealous best friend would ever want to separate you.
                  </p>
                </div>

                <div className="mt-8 flex justify-center">
                  <button
                    onClick={() => {
                      playGlitch();
                      setPreShatterState('passweird_spiral');
                    }}
                    className="transition-all active:translate-x-[3px] active:translate-y-[3px] active:shadow-[3px_3px_0_rgba(0,0,0,1)] cursor-pointer z-30"
                    style={{
                      backgroundColor: '#00ff66',
                      border: '4px solid black',
                      color: 'black',
                      fontWeight: '800',
                      fontFamily: '"Space Grotesk", sans-serif',
                      fontSize: '1.25rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      padding: '1.25rem 2rem',
                      borderRadius: '0.75rem',
                      boxShadow: '6px 6px 0px 0px #000000',
                      outline: 'none'
                    }}
                  >
                    Find My Match
                  </button>
                </div>

                <p
                  className="mt-6 text-[11px]"
                  style={{
                    color: '#6b7280',
                    fontFamily: 'monospace'
                  }}
                >
                  *ish, but probably not. Don't use these for real.
                </p>
              </div>
            </div>
          )}

          {preShatterState === 'passweird_spiral' && (
            <div
              className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center p-6 overflow-hidden bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: "url('./bg_2.jpg')"
              }}
            >
              <AlienCat />

              {/* Infinite Hypnotic Spiral */}
              <div className="z-10 flex items-center justify-center flex-1 pt-24 md:pt-32">
                <svg className="w-[260px] h-[260px] md:w-[350px] md:h-[350px] animate-[spin_3s_linear_infinite] filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)]" viewBox="0 0 200 200">
                  <path d={generateSpiralPath()} fill="none" stroke="black" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </div>

              {/* Elastic Dropped Headline Text based on active slide */}
              <div className="absolute inset-x-0 top-10 z-20 flex justify-center px-6">
                {spiralSlide === 0 && (
                  <div
                    key="slide0"
                    className="bg-[#050508]/95 backdrop-blur-xl border-4 border-[#ff003c] px-8 py-5 rounded-2xl shadow-[0_0_30px_rgba(255,0,60,0.25)] max-w-2xl text-center animate-elastic-drop select-none"
                  >
                    <h1 className="text-3xl md:text-5xl font-black font-sans uppercase tracking-tighter leading-none italic filter drop-shadow-[0_3px_0_#ff003c]">
                      YOUR MATCH
                    </h1>
                    <h1 className="text-2xl md:text-4xl font-black font-sans uppercase tracking-tighter leading-none mt-2 italic text-[#ff003c]">
                      DOES NOT EXIST.
                    </h1>
                  </div>
                )}
                {spiralSlide === 1 && (
                  <div
                    key="slide1"
                    className="bg-[#050508]/95 backdrop-blur-xl border-4 border-[#ff003c] px-8 py-5 rounded-2xl shadow-[0_0_30px_rgba(255,0,60,0.25)] max-w-2xl text-center animate-elastic-drop select-none"
                  >
                    <h1 className="text-3xl md:text-5xl font-black font-sans uppercase tracking-tighter leading-none italic filter drop-shadow-[0_3px_0_#ff003c]">
                      {ROASTS[activeRoastIndex].slide1.line1}
                    </h1>
                    <h1 className="text-2xl md:text-4xl font-black font-sans uppercase tracking-tighter leading-none mt-2 italic text-[#ff003c]">
                      {ROASTS[activeRoastIndex].slide1.line2}
                    </h1>
                  </div>
                )}
                {spiralSlide === 2 && (
                  <div
                    key="slide2"
                    className="bg-[#050508]/95 backdrop-blur-xl border-4 border-[#ff003c] px-8 py-5 rounded-2xl shadow-[0_0_30px_rgba(255,0,60,0.25)] max-w-2xl text-center animate-elastic-drop select-none"
                  >
                    <h1 className="text-3xl md:text-5xl font-black font-sans uppercase tracking-tighter leading-none italic filter drop-shadow-[0_3px_0_#ff003c]">
                      {ROASTS[activeRoastIndex].slide2.line1}
                    </h1>
                    <h1 className="text-2xl md:text-4xl font-black font-sans uppercase tracking-tighter leading-none mt-2 italic text-[#ff003c]">
                      {ROASTS[activeRoastIndex].slide2.line2}
                    </h1>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
      {/* 4. 10-Second Prank Wall overlay (smashthewalls.com style) */}
      {showRedPrankWall && (
        <SmashWall 
          onClose={() => setShowRedPrankWall(false)} 
          playBassDrop={playBassDrop}
          playGlassShatter={playGlassShatter}
          playGlitch={playGlitch}
        />
      )}
    </div>
  );
};

export default ConsentScreen;
