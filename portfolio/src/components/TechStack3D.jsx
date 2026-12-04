import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree, useLoader } from '@react-three/fiber';
import { Physics, useSphere, usePlane } from '@react-three/cannon';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowDown, Orbit, Wind } from 'lucide-react';
import * as THREE from 'three';

const techLogos = import.meta.glob('../assets/tech-logos/*.{webp,jpg,png,jpeg}', { eager: true });

const formatName = (raw) =>
  raw
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

const technologies = Object.entries(techLogos).map(([path, module]) => ({
  name: formatName(path.split('/').pop().split('.')[0]),
  image: module.default || module,
}));

function MouseSphere() {
  const { viewport, mouse } = useThree();
  const [, api] = useSphere(() => ({
    type: 'Kinematic',
    args: [2.4],
    position: [0, 0, -100],
  }));

  useFrame(() => {
    if (Math.abs(mouse.x) > 0.03 || Math.abs(mouse.y) > 0.03) {
      const x = (mouse.x * viewport.width) / 2;
      const y = (mouse.y * viewport.height) / 2;
      api.position.set(x, y, 0);
    } else {
      api.position.set(0, 0, -100);
    }
  });

  return null;
}

function TechNode({ position, tech, mode, burstKey, onHoverChange }) {
  const { viewport } = useThree();
  const texture = useLoader(THREE.TextureLoader, tech.image);

  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 1);

  const isMobile = viewport.width < 16;
  const nodeSize = isMobile ? Math.min(viewport.width / 11.5, 1.45) : 2.1;

  const [ref, api] = useSphere(() => ({
    mass: 1,
    position,
    args: [nodeSize],
    linearDamping: mode === 'orbit' ? 0.96 : mode === 'zeroG' ? 0.5 : 0.25,
    angularDamping: 0.9,
    material: { restitution: mode === 'gravity' ? 0.65 : 0.3, friction: 0.1 },
  }));

  const [hovered, setHover] = useState(false);
  const pos = useRef([0, 0, 0]);

  useEffect(() => {
    const unsub = api.position.subscribe((v) => (pos.current = v));
    return unsub;
  }, [api.position]);

  // Update damping when mode changes
  useEffect(() => {
    api.linearDamping.set(mode === 'orbit' ? 0.96 : mode === 'zeroG' ? 0.45 : 0.25);
  }, [mode, api]);

  useEffect(() => {
    if (burstKey === 0) return;
    api.applyImpulse(
      [
        (Math.random() - 0.5) * 35,
        Math.random() * 24 + 8,
        (Math.random() - 0.5) * 14,
      ],
      [0, 0, 0]
    );
  }, [burstKey, api]);

  useFrame(() => {
    const [px, py, pz] = pos.current;

    if (Math.abs(px) > 50 || Math.abs(py) > 50 || Math.abs(pz) > 50) {
      api.position.set(0, 2, 0);
      api.velocity.set(0, 0, 0);
    }

    if (mode === 'orbit') {
      const strength = hovered ? 6 : 24;
      api.applyForce([-px * strength, -py * strength, -pz * strength], [0, 0, 0]);
    } else if (mode === 'zeroG') {
      api.applyForce([-px * 2, -py * 2, -pz * 4], [0, 0, 0]);
    }
  });

  const handleBounceClick = (e) => {
    e.stopPropagation();
    api.applyImpulse(
      [(Math.random() - 0.5) * 14, 18, (Math.random() - 0.5) * 8],
      [0, 0, 0]
    );
  };

  return (
    <group
      ref={ref}
      onClick={handleBounceClick}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
        onHoverChange(tech.name);
      }}
      onPointerOut={() => {
        setHover(false);
        onHoverChange(null);
      }}
    >
      <mesh scale={hovered ? 1.08 : 1}>
        <sphereGeometry args={[nodeSize, 32, 32]} />
        <meshStandardMaterial
          map={texture}
          metalness={0.35}
          roughness={0.3}
          emissive="#e06c48"
          emissiveIntensity={hovered ? 0.22 : 0}
        />
      </mesh>
    </group>
  );
}

function Borders() {
  const { viewport } = useThree();
  const width = viewport.width;
  const height = viewport.height;
  const isMobile = width < 16;
  const padX = isMobile ? 0.6 : 1.0;
  const topPad = isMobile ? 2.6 : 1.8;
  const bottomPad = isMobile ? 2.6 : 1.8;
  usePlane(() => ({ position: [0, -height / 2 + bottomPad, 0], rotation: [-Math.PI / 2, 0, 0] }));
  usePlane(() => ({ position: [0, height / 2 - topPad, 0], rotation: [Math.PI / 2, 0, 0] }));
  usePlane(() => ({ position: [-width / 2 + padX, 0, 0], rotation: [0, Math.PI / 2, 0] }));
  usePlane(() => ({ position: [width / 2 - padX, 0, 0], rotation: [0, -Math.PI / 2, 0] }));
  usePlane(() => ({ position: [0, 0, -5], rotation: [0, 0, 0] }));
  usePlane(() => ({ position: [0, 0, 5], rotation: [0, Math.PI, 0] }));
  return null;
}

const modes = [
  { id: 'orbit', label: 'Orbit', icon: <Orbit size={14} /> },
  { id: 'gravity', label: 'Gravity', icon: <ArrowDown size={14} /> },
  { id: 'zeroG', label: 'Zero-G', icon: <Wind size={14} /> },
];

const TechStack3D = () => {
  const sectionRef = useRef(null);
  const [mode, setMode] = useState('orbit');
  const [burstKey, setBurstKey] = useState(0);
  const [hoveredTech, setHoveredTech] = useState(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  const headerY = useTransform(smoothProgress, [0, 1], [24, -24]);
  const cardY = useTransform(smoothProgress, [0, 1], [40, -35]);
  const gravityVector = mode === 'gravity' ? [0, -22, 0] : [0, 0, 0];

  return (
    <section ref={sectionRef} id="tech" className="section container" style={{ position: 'relative' }}>
      <motion.div
        className="bento-card"
        style={{
          y: cardY,
          background: 'var(--playground-bg)',
          height: '82vh',
          minHeight: '560px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Top Header */}
        <motion.div
          style={{
            position: 'absolute',
            top: 'clamp(1.25rem, 3vw, 2.25rem)',
            left: 0,
            width: '100%',
            zIndex: 10,
            pointerEvents: 'none',
            padding: '0 1.25rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            y: headerY,
          }}
        >
          <span className="section-label" style={{ marginBottom: '0.5rem' }}>
            Interactive Playground
          </span>
          <h2
            style={{
              fontSize: 'clamp(1.9rem, 4.2vw, 3rem)',
              fontWeight: 800,
              color: 'var(--text-primary)',
              letterSpacing: '-0.03em',
            }}
          >
            Tools &{' '}
            <span className="editorial-serif" style={{ color: 'var(--accent-color)', fontSize: '1.08em' }}>
              Technologies.
            </span>
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
            Move your cursor, click a sphere to bounce, or switch physics modes below
          </p>
        </motion.div>

        {/* Hovered Tech Name Badge */}
        <AnimatePresence>
          {hoveredTech && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.18 }}
              style={{
                position: 'absolute',
                bottom: '5.5rem',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 12,
                pointerEvents: 'none',
                padding: '0.45rem 1.1rem',
                borderRadius: '999px',
                background: 'var(--playground-pill-bg)',
                border: '1px solid rgba(224, 108, 72, 0.45)',
                color: 'var(--text-primary)',
                fontSize: '0.84rem',
                fontWeight: 600,
                boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
              }}
            >
              {hoveredTech}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Interactive Controls */}
        <div
          className="tech-controls-bar"
          style={{
            position: 'absolute',
            bottom: '1.25rem',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 12,
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
            padding: '0.32rem',
            borderRadius: '999px',
            background: 'var(--playground-pill-bg)',
            backdropFilter: 'blur(14px)',
            border: '1px solid var(--border-subtle)',
            maxWidth: 'calc(100% - 1.5rem)',
            whiteSpace: 'nowrap',
          }}
        >
          {modes.map((m) => {
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                className="tech-control-btn"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.45rem 0.85rem',
                  borderRadius: '999px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  background: active ? 'var(--btn-solid-bg)' : 'transparent',
                  color: active ? 'var(--btn-solid-text)' : 'var(--text-secondary)',
                  transition: 'all 0.2s ease',
                }}
              >
                {m.icon}
                {m.label}
              </button>
            );
          })}

          <div style={{ width: '1px', height: '16px', background: 'var(--border-subtle)', margin: '0 0.1rem' }} />

          <button
            onClick={() => setBurstKey((k) => k + 1)}
            className="tech-control-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.45rem 0.9rem',
              borderRadius: '999px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.78rem',
              fontWeight: 600,
              background: 'var(--accent-color)',
              color: '#fff',
              transition: 'transform 0.15s ease',
            }}
            onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.95)')}
            onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <Sparkles size={13} /> Scatter
          </button>
        </div>

        {/* 3D Physics Canvas */}
        <div style={{ width: '100%', height: '100%', touchAction: 'pan-y', position: 'relative' }}>
          <Canvas camera={{ position: [0, 0, 30], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true }}>
            <ambientLight intensity={1.1} />
            <pointLight position={[10, 12, 20]} intensity={160} color="#ffffff" />
            <pointLight position={[-10, -10, 15]} intensity={65} color="#e06c48" />
            <Suspense
              fallback={
                <mesh>
                  <sphereGeometry args={[2]} />
                  <meshBasicMaterial color="#e06c48" wireframe />
                </mesh>
              }
            >
              <Physics gravity={gravityVector} iterations={10}>
                <Borders />
                <MouseSphere />
                {technologies.map((tech, i) => {
                  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
                  const dynamicRadius = isMobile ? 4.2 : 11;
                  return (
                    <TechNode
                      key={tech.name}
                      tech={tech}
                      mode={mode}
                      burstKey={burstKey}
                      onHoverChange={setHoveredTech}
                      position={[
                        Math.cos(i * ((Math.PI * 2) / technologies.length)) * dynamicRadius,
                        Math.sin(i * ((Math.PI * 2) / technologies.length)) * dynamicRadius,
                        0,
                      ]}
                    />
                  );
                })}
              </Physics>
            </Suspense>
          </Canvas>
        </div>

        <style>{`
          @media (max-width: 520px) {
            .tech-control-btn {
              padding: 0.4rem 0.65rem !important;
              font-size: 0.72rem !important;
              gap: 0.25rem !important;
            }
          }
        `}</style>
      </motion.div>
    </section>
  );
};

export default TechStack3D;
