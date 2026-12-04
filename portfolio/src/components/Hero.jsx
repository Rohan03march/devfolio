import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { ArrowRight, MapPin, Code2, Smartphone } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import WeatherTimePill, { getWeatherMood, moodStyles } from './WeatherTimePill';

const TypewriterCycle = ({ words, typingSpeed = 85, deletingSpeed = 42, pauseMs = 1600 }) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [phase, setPhase] = useState('typing'); // 'typing' | 'pausing' | 'deleting' | 'waiting'

  useEffect(() => {
    const currentWord = words[wordIndex];
    let timeout;

    if (phase === 'typing') {
      if (text.length < currentWord.length) {
        const nextChar = currentWord[text.length];
        const base = nextChar === ' ' ? typingSpeed * 1.45 : typingSpeed;
        const jitter = (Math.random() - 0.5) * 45;
        timeout = setTimeout(() => {
          setText(currentWord.slice(0, text.length + 1));
        }, Math.max(40, base + jitter));
      } else {
        setPhase('pausing');
      }
    } else if (phase === 'pausing') {
      timeout = setTimeout(() => {
        setPhase('deleting');
      }, pauseMs);
    } else if (phase === 'deleting') {
      if (text.length > 0) {
        const jitter = (Math.random() - 0.5) * 16;
        timeout = setTimeout(() => {
          setText(currentWord.slice(0, text.length - 1));
        }, Math.max(24, deletingSpeed + jitter));
      } else {
        setPhase('waiting');
      }
    } else if (phase === 'waiting') {
      timeout = setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % words.length);
        setPhase('typing');
      }, 320);
    }

    return () => clearTimeout(timeout);
  }, [text, phase, wordIndex, words, typingSpeed, deletingSpeed, pauseMs]);

  const isActive = phase === 'typing' || phase === 'deleting';

  return (
    <span style={{ display: 'inline-flex', alignItems: 'baseline', minHeight: '1.15em' }}>
      <span
        style={{
          fontFamily: "'Caveat', cursive",
          fontWeight: 700,
          letterSpacing: '0em',
          color: '#ff7854',
          fontSize: '1.2em',
          transform: 'rotate(-1deg)',
          display: 'inline-block',
        }}
      >
        {text.split('').map((char, idx) => (
          <motion.span
            key={`${wordIndex}-${idx}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            style={{ display: 'inline-block', whiteSpace: 'pre' }}
          >
            {char}
          </motion.span>
        ))}
        {text.length === 0 && '\u00A0'}
      </span>
      <motion.span
        animate={isActive ? { opacity: 1 } : { opacity: [1, 0, 1] }}
        transition={
          isActive
            ? { duration: 0.05 }
            : { duration: 0.75, repeat: Infinity, ease: 'linear' }
        }
        style={{
          display: 'inline-block',
          width: '3px',
          height: '0.78em',
          background: '#ff7854',
          marginLeft: '5px',
          borderRadius: '2px',
          transform: 'translateY(0.05em)',
        }}
      />
    </span>
  );
};

const techMarquee = [
  {
    name: 'React',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  },
  {
    name: 'Next.js',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg',
  },
  {
    name: 'React Native',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  },
  {
    name: 'TypeScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
  },
  {
    name: 'JavaScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
  },
  {
    name: 'Node.js',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
  },
  {
    name: 'Firebase',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg',
  },
  {
    name: 'Supabase',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg',
  },
  {
    name: 'MongoDB',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg',
  },
  {
    name: 'Tailwind CSS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
  },
];

const HeroBentoCard = ({ children, style = {}, glowColor = 'rgba(224, 108, 72, 0.22)', delay = 0, onClick }) => {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  const rotateX = useSpring(useMotionValue(0), { stiffness: 260, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 260, damping: 20 });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setSpot({ x: px * 100, y: py * 100 });
    rotateX.set((0.5 - py) * 14);
    rotateY.set((px - 0.5) * 14);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: 140, y: 24, rotate: 4, scale: 0.94 }}
      animate={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
      transition={{
        type: 'spring',
        stiffness: 110,
        damping: 18,
        mass: 0.85,
        delay,
      }}
      whileHover={{ y: -8, scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className="bento-card"
      style={{
        ...style,
        transformPerspective: 800,
        rotateX,
        rotateY,
        cursor: onClick ? 'pointer' : 'default',
        borderColor: hovered ? 'rgba(224, 108, 72, 0.55)' : 'var(--border-subtle)',
        boxShadow: hovered
          ? '0 22px 45px rgba(0, 0, 0, 0.5), 0 0 28px rgba(224, 108, 72, 0.14)'
          : '0 4px 24px rgba(0, 0, 0, 0.2)',
        transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
      }}
    >
      {/* Interactive Cursor Spotlight */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.25s ease',
          background: `radial-gradient(240px circle at ${spot.x}% ${spot.y}%, ${glowColor}, transparent 70%)`,
          zIndex: 0,
        }}
      />
      <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>{children}</div>
    </motion.div>
  );
};

/* Sleek Editorial Miniature Tower Crane */
const MiniatureCrane = () => (
  <motion.div
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.1 }}
    style={{
      position: 'absolute',
      top: '-58px',
      right: '-14px',
      width: '170px',
      height: '110px',
      pointerEvents: 'none',
      zIndex: 10,
    }}
  >
    <svg viewBox="0 0 180 120" width="100%" height="100%" fill="none">
      {/* Vertical Mast */}
      <line x1="145" y1="115" x2="145" y2="20" stroke="rgba(244,243,239,0.45)" strokeWidth="2.5" />
      <line x1="153" y1="115" x2="153" y2="20" stroke="rgba(244,243,239,0.28)" strokeWidth="1.5" />
      <path d="M145 95 L153 85 M145 75 L153 65 M145 55 L153 45 M145 35 L153 25" stroke="rgba(244,243,239,0.25)" strokeWidth="1.2" />

      {/* Horizontal Jib Arm */}
      <line x1="18" y1="24" x2="170" y2="24" stroke="#f4f3ef" strokeWidth="2.5" strokeLinecap="round" />
      {/* Counter-jib & Support Cables */}
      <line x1="149" y1="10" x2="38" y2="24" stroke="rgba(224,108,72,0.75)" strokeWidth="1.3" />
      <line x1="149" y1="10" x2="168" y2="24" stroke="rgba(224,108,72,0.75)" strokeWidth="1.3" />
      <line x1="149" y1="24" x2="149" y2="8" stroke="#ff7854" strokeWidth="2.5" strokeLinecap="round" />
      {/* Counterweight */}
      <rect x="158" y="25" width="14" height="9" rx="2" fill="#e06c48" />
      {/* Beacon Light */}
      <motion.circle
        cx="149"
        cy="7"
        r="2.5"
        fill="#ff7854"
        animate={{ opacity: [1, 0.2, 1] }}
        transition={{ duration: 1.4, repeat: Infinity }}
      />

      {/* Animated Trolley + Cable + Hook */}
      <motion.g
        animate={{ x: [0, -52, -16, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="92" y="22" width="14" height="5" rx="1.5" fill="#ff7854" />
        <motion.line
          x1="99"
          y1="27"
          x2="99"
          y2="58"
          stroke="rgba(244,243,239,0.65)"
          strokeWidth="1.4"
          strokeDasharray="2 2"
          animate={{ y2: [52, 66, 48, 52] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M96 58 Q99 64 103 59"
          stroke="#ff7854"
          strokeWidth="2"
          strokeLinecap="round"
          animate={{ y: [-6, 8, -10, -6] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.g>
    </svg>
  </motion.div>
);

/* Miniature Ladder + Tiny Builder on the Left Edge */
const MiniatureLadderBuilder = () => (
  <motion.div
    initial={{ opacity: 0, x: -16 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.7, delay: 0.5 }}
    style={{
      position: 'absolute',
      bottom: '16px',
      left: '-24px',
      width: '56px',
      height: '110px',
      pointerEvents: 'none',
      zIndex: 10,
    }}
  >
    <svg viewBox="0 0 60 115" width="100%" height="100%" fill="none">
      {/* Tilted Ladder leaning on bento box */}
      <g transform="rotate(10 30 90)">
        <line x1="16" y1="12" x2="16" y2="108" stroke="rgba(244,243,239,0.55)" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="34" y1="12" x2="34" y2="108" stroke="rgba(244,243,239,0.55)" strokeWidth="2.4" strokeLinecap="round" />
        {[24, 40, 56, 72, 88, 100].map((y) => (
          <line key={y} x1="16" y1={y} x2="34" y2={y} stroke="rgba(244,243,239,0.4)" strokeWidth="1.8" />
        ))}
      </g>

      {/* Tiny Builder climbing / adjusting */}
      <motion.g
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Hardhat */}
        <path d="M22 33 C22 28 32 28 32 33 Z" fill="#ff7854" />
        <line x1="20" y1="33" x2="34" y2="33" stroke="#ff7854" strokeWidth="1.6" strokeLinecap="round" />
        {/* Head */}
        <circle cx="27" cy="36" r="3.2" fill="#f4f3ef" />
        {/* Body */}
        <rect x="23.5" y="40" width="7" height="11" rx="2.5" fill="#e06c48" />
        {/* Arm reaching to box */}
        <motion.line
          x1="30"
          y1="43"
          x2="42"
          y2="39"
          stroke="#f4f3ef"
          strokeWidth="2.2"
          strokeLinecap="round"
          animate={{ y2: [39, 35, 39] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Legs */}
        <line x1="25" y1="51" x2="23" y2="62" stroke="#f4f3ef" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="29" y1="51" x2="31" y2="60" stroke="#f4f3ef" strokeWidth="2.2" strokeLinecap="round" />
      </motion.g>
    </svg>
  </motion.div>
);

/* Tiny Builder on Bottom-Right Guiding / Leveling */
const MiniatureFloorBuilder = () => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, delay: 0.75 }}
    style={{
      position: 'absolute',
      bottom: '-18px',
      right: '14px',
      width: '54px',
      height: '46px',
      pointerEvents: 'none',
      zIndex: 10,
    }}
  >
    <svg viewBox="0 0 60 50" width="100%" height="100%" fill="none">
      {/* Tiny Cone */}
      <polygon points="46,44 50,32 54,44" fill="#ff7854" />
      <line x1="44" y1="44" x2="56" y2="44" stroke="#f4f3ef" strokeWidth="1.5" strokeLinecap="round" />

      {/* Standing Worker */}
      <motion.g
        animate={{ x: [0, -3, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M16 14 C16 9 26 9 26 14 Z" fill="#ff7854" />
        <line x1="14" y1="14" x2="28" y2="14" stroke="#ff7854" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="21" cy="17.5" r="3.2" fill="#f4f3ef" />
        <rect x="17.5" y="21.5" width="7" height="11" rx="2.5" fill="#e06c48" />
        <line x1="19" y1="32.5" x2="18" y2="44" stroke="#f4f3ef" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="23" y1="32.5" x2="25" y2="44" stroke="#f4f3ef" strokeWidth="2.2" strokeLinecap="round" />
        {/* Arm pointing up at card */}
        <line x1="24" y1="24" x2="33" y2="19" stroke="#f4f3ef" strokeWidth="2" strokeLinecap="round" />
      </motion.g>
    </svg>
  </motion.div>
);

const WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=12.9716&longitude=77.5946&current=temperature_2m,weather_code,is_day&timezone=Asia/Kolkata';

const rainDrops = Array.from({ length: 24 }, (_, i) => ({
  left: (i * 4.3 + 2) % 98,
  duration: 0.95 + (i % 5) * 0.18,
  delay: (i % 7) * 0.22,
  height: 18 + (i % 3) * 10,
}));

const HeroWeatherAtmosphere = ({ mood }) => {
  if (mood === 'rain' || mood === 'storm') {
    return (
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 1 }}>
        {rainDrops.map((drop, i) => (
          <motion.div
            key={i}
            animate={{ y: ['-10vh', '105vh'], opacity: [0, 0.35, 0] }}
            transition={{
              duration: drop.duration,
              repeat: Infinity,
              delay: drop.delay,
              ease: 'linear',
            }}
            style={{
              position: 'absolute',
              left: `${drop.left}%`,
              top: 0,
              width: '1.5px',
              height: `${drop.height}px`,
              borderRadius: '999px',
              background: 'linear-gradient(180deg, transparent, rgba(56, 189, 248, 0.65))',
              transform: 'rotate(8deg)',
            }}
          />
        ))}
      </div>
    );
  }

  if (mood === 'cold') {
    return (
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 1 }}>
        {[18, 36, 58, 76].map((topPct, i) => (
          <motion.div
            key={topPct}
            animate={{ x: ['-30vw', '120vw'], opacity: [0, 0.25, 0] }}
            transition={{
              duration: 5.5 + i * 1.1,
              repeat: Infinity,
              delay: i * 1.2,
              ease: 'easeInOut',
            }}
            style={{
              position: 'absolute',
              top: `${topPct}%`,
              left: 0,
              width: '260px',
              height: '2px',
              borderRadius: '999px',
              background: 'linear-gradient(90deg, transparent, rgba(103, 232, 249, 0.55), transparent)',
              filter: 'blur(1px)',
            }}
          />
        ))}
      </div>
    );
  }

  if (mood === 'cloudy') {
    return (
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 1 }}>
        {[20, 55].map((topPct, i) => (
          <motion.div
            key={topPct}
            animate={{ x: ['-15%', '15%', '-15%'] }}
            transition={{ duration: 16 + i * 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              top: `${topPct}%`,
              left: i === 0 ? '5%' : '45%',
              width: '420px',
              height: '180px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(148, 163, 184, 0.1) 0%, transparent 70%)',
              filter: 'blur(30px)',
            }}
          />
        ))}
      </div>
    );
  }

  if (mood === 'night') {
    return (
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 1 }}>
        {[
          { top: '18%', left: '12%' },
          { top: '26%', left: '42%' },
          { top: '14%', left: '72%' },
          { top: '38%', left: '88%' },
          { top: '44%', left: '24%' },
        ].map((pos, i) => (
          <motion.span
            key={i}
            animate={{ opacity: [0.15, 0.75, 0.15], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 2.8 + i * 0.6, repeat: Infinity, delay: i * 0.4 }}
            style={{
              position: 'absolute',
              top: pos.top,
              left: pos.left,
              width: '3px',
              height: '3px',
              borderRadius: '50%',
              background: '#c7d2fe',
            }}
          />
        ))}
      </div>
    );
  }

  return null;
};

const Hero = () => {
  const sectionRef = useRef(null);
  const navigate = useNavigate();
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    let active = true;
    const fetchWeather = async () => {
      try {
        const res = await fetch(WEATHER_URL);
        if (!res.ok) return;
        const data = await res.json();
        if (active && data?.current) {
          setWeather({
            temp: Math.round(data.current.temperature_2m),
            code: data.current.weather_code,
            isDay: data.current.is_day,
          });
        }
      } catch {
        // Fallback gracefully if offline
      }
    };
    fetchWeather();
    const timer = setInterval(fetchWeather, 15 * 60 * 1000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  const weatherMood = getWeatherMood(weather);
  const weatherShade = moodStyles[weatherMood].heroShade;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // Parallax layers
  const leftY = useTransform(smoothProgress, [0, 1], [0, -70]);
  const rightCard1Y = useTransform(smoothProgress, [0, 1], [0, -110]);
  const rightCard2Y = useTransform(smoothProgress, [0, 1], [0, -45]);
  const bgShapeY = useTransform(smoothProgress, [0, 1], [0, 120]);
  const fadeOut = useTransform(smoothProgress, [0, 0.8], [1, 0.15]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="hero-section"
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        overflow: 'hidden',
        background: 'var(--primary-color)',
        paddingTop: 'clamp(5.2rem, 10vh, 7rem)',
      }}
    >
      {/* Weather-Reactive Ambient Shade */}
      <motion.div
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-8%',
          width: '680px',
          height: '680px',
          borderRadius: '50%',
          background: weatherShade,
          pointerEvents: 'none',
          y: bgShapeY,
          zIndex: 0,
          transition: 'background 0.6s ease',
        }}
      />

      {/* Weather-Reactive Particle / Breeze / Cloud Layer */}
      <HeroWeatherAtmosphere mood={weatherMood} />

      {/* Main Asymmetric Split Grid */}
      <div
        className="container hero-split"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gridTemplateColumns: '1.25fr 0.9fr',
          gap: 'clamp(2.5rem, 5vw, 4.5rem)',
          alignItems: 'center',
          flex: 1,
          paddingBottom: '3.5rem',
        }}
      >
        {/* Left Editorial Column */}
        <motion.div style={{ y: leftY, opacity: fadeOut }}>
          <WeatherTimePill weather={weather} />

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: 'clamp(2rem, 4.2vw, 3.6rem)',
              lineHeight: 1.08,
              fontWeight: 800,
              letterSpacing: '-0.035em',
              color: 'var(--text-primary)',
              marginBottom: '1.5rem',
            }}
          >
            Crafting{' '}
            <br />
            <TypewriterCycle
              words={[
                'fast web apps',
                'mobile experiences',
                'scalable backends',
                'clean interfaces',
              ]}
            />
            <br />
            that feel effortless.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: 'clamp(1rem, 1.8vw, 1.16rem)',
              color: 'var(--text-secondary)',
              lineHeight: 1.7,
              maxWidth: '540px',
              marginBottom: '2.5rem',
            }}
          >
            I’m <strong style={{ color: 'var(--text-primary)' }}>Rohan P</strong>, a Full-Stack &
            Mobile Developer with 5+ years of experience turning complex product ideas into fast,
            clean, and reliable software.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem' }}
          >
            <Link
              to="/projects"
              style={{
                padding: '0.95rem 1.85rem',
                borderRadius: '999px',
                background: 'var(--btn-solid-bg)',
                color: 'var(--btn-solid-text)',
                fontWeight: 600,
                fontSize: '0.95rem',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                transition: 'transform 0.2s ease, background 0.2s ease, color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--accent-color)';
                e.currentTarget.style.color = '#ffffff';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--btn-solid-bg)';
                e.currentTarget.style.color = 'var(--btn-solid-text)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Explore Work <ArrowRight size={17} />
            </Link>

            <Link
              to="/contact"
              style={{
                padding: '0.95rem 1.85rem',
                borderRadius: '999px',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text-primary)',
                fontWeight: 600,
                fontSize: '0.95rem',
                textDecoration: 'none',
                transition: 'transform 0.2s ease, background 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--bg-muted)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--bg-surface)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Contact Me
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Parallax Bento Stack + Construction Miniatures */}
        <div
          className="hero-bento-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1rem',
            position: 'relative',
            marginTop: '-0.75rem',
          }}
        >
          <MiniatureCrane />
          <MiniatureLadderBuilder />
          <MiniatureFloorBuilder />
          <motion.div
            style={{ y: rightCard1Y, display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            <HeroBentoCard
              delay={0.15}
              onClick={() => navigate('/experience')}
              style={{
                padding: '1.75rem',
                background: 'var(--hero-stat-bg)',
                color: 'var(--text-primary)',
              }}
            >
              <div style={{ fontSize: '2.6rem', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1 }}>
                5<span style={{ color: 'var(--accent-color)' }}>+</span>
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                Years building production web & mobile apps
              </div>
            </HeroBentoCard>

            <HeroBentoCard
              delay={0.41}
              onClick={() => navigate('/services')}
              style={{ padding: '1.6rem' }}
            >
              <Code2 size={22} style={{ color: 'var(--accent-color)', marginBottom: '0.8rem' }} />
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.3rem' }}>
                Web Platforms
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                React, Next.js, Node.js & scalable cloud backends.
              </div>
            </HeroBentoCard>
          </motion.div>

          <motion.div
            className="hero-bento-col-2"
            style={{
              y: rightCard2Y,
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              marginTop: '2rem',
            }}
          >
            <HeroBentoCard
              delay={0.28}
              onClick={() => navigate('/services')}
              style={{ padding: '1.6rem' }}
            >
              <Smartphone size={22} style={{ color: 'var(--accent-color)', marginBottom: '0.8rem' }} />
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.3rem' }}>
                Mobile Apps
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Cross-platform iOS & Android apps with React Native.
              </div>
            </HeroBentoCard>

            <Link to="/projects" style={{ textDecoration: 'none', color: 'inherit' }}>
              <HeroBentoCard
                delay={0.54}
                style={{ padding: '1.6rem', background: 'var(--bg-muted)', cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--accent-color)', fontWeight: 700, fontSize: '0.82rem', marginBottom: '0.5rem' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                    <MapPin size={15} /> INDIA
                  </span>
                  <ArrowRight size={14} />
                </div>
                <div style={{ fontWeight: 700, fontSize: '1.35rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                  11+ Shipped
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                  Live apps, SaaS & client launches
                </div>
              </HeroBentoCard>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Smooth Marquee Strip */}
      <div
        className="hero-marquee"
        style={{
          borderTop: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)',
          background: 'var(--bg-surface)',
          padding: '1rem 0',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          style={{ display: 'inline-flex', gap: '2.5rem', alignItems: 'center' }}
        >
          {[...techMarquee, ...techMarquee].map((item, i) => (
            <span
              key={i}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.65rem',
                fontSize: '0.92rem',
                fontWeight: 600,
                color: 'var(--text-secondary)',
              }}
            >
              <img
                src={item.icon}
                alt={item.name}
                style={{
                  width: '22px',
                  height: '22px',
                  objectFit: 'contain',
                  flexShrink: 0,
                }}
              />
              {item.name}
            </span>
          ))}
        </motion.div>
      </div>

      <style>{`
        .hero-bento-grid .bento-card {
          min-height: 158px;
        }
        @media (max-width: 960px) {
          .hero-split {
            grid-template-columns: 1fr !important;
          }
          .hero-bento-grid {
            margin-top: 0 !important;
          }
        }
        @media (max-width: 768px) {
          .hero-section {
            min-height: auto !important;
            padding-top: 6.5rem !important;
          }
          .hero-split {
            gap: 2.25rem !important;
            padding-bottom: 2.5rem !important;
          }
          .hero-bento-grid {
            gap: 0.85rem !important;
          }
          .hero-bento-grid .bento-card {
            min-height: 140px !important;
            padding: 1.35rem !important;
            border-radius: 20px !important;
          }
          .hero-bento-col-2 {
            margin-top: 0 !important;
            gap: 0.85rem !important;
          }
          .hero-marquee {
            padding: 0.9rem 0 !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
