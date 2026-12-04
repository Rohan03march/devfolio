import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Layers, ShieldCheck, Zap, Cpu } from 'lucide-react';

const masteryCards = [
  {
    icon: <Layers size={20} />,
    title: 'Full Stack Systems',
    desc: 'End-to-end web and mobile applications, from database architecture to intuitive user interfaces.',
  },
  {
    icon: <Cpu size={20} />,
    title: 'Performance Engineering',
    desc: 'Optimizing applications for speed, scalability, and smooth real-time user experiences.',
  },
  {
    icon: <ShieldCheck size={20} />,
    title: 'Secure Architecture',
    desc: 'Implementing authentication, data protection, and secure backend systems in every build.',
  },
  {
    icon: <Zap size={20} />,
    title: 'Modern Tech Stack',
    desc: 'React, Next.js, Node.js, React Native, Expo, Firebase, and modern cloud infrastructure.',
  },
];

const About = () => {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  const headerY = useTransform(smoothProgress, [0, 1], [35, -35]);
  const topRowY = useTransform(smoothProgress, [0, 1], [50, -50]);
  const bottomRowY = useTransform(smoothProgress, [0, 1], [80, -30]);
  const bgGlowY = useTransform(smoothProgress, [0, 1], [-60, 80]);

  return (
    <section ref={sectionRef} id="about" className="section container" style={{ position: 'relative' }}>
      <motion.div
        style={{
          position: 'absolute',
          top: '15%',
          left: '-10%',
          width: '460px',
          height: '460px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(224, 108, 72, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          y: bgGlowY,
          zIndex: 0,
        }}
      />

      <motion.div style={{ marginBottom: '3rem', y: headerY, position: 'relative', zIndex: 1 }}>
        <span className="section-label" style={{ display: 'inline-block', marginBottom: '0.75rem' }}>
          About Me
        </span>
        <h2
          style={{
            fontSize: 'clamp(2.2rem, 4.8vw, 3.5rem)',
            lineHeight: 1.08,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: 'var(--text-primary)',
            maxWidth: '760px',
          }}
        >
          Crafting software where{' '}
          <span className="editorial-serif" style={{ color: 'var(--accent-color)', fontSize: '1.08em' }}>
            engineering
          </span>{' '}
          meets clarity.
        </h2>
      </motion.div>

      {/* Top Bento Row: Wide Bio + Accent Highlight Card */}
      <motion.div
        style={{ y: topRowY }}
        className="about-bento-top"
      >
        <div
          className="bento-card"
          style={{
            padding: 'clamp(1.75rem, 4vw, 2.75rem)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1.25rem',
          }}
        >
          <p
            style={{
              color: 'var(--text-primary)',
              fontSize: 'clamp(1.05rem, 1.8vw, 1.22rem)',
              lineHeight: 1.75,
              fontWeight: 500,
            }}
          >
            Full-stack Web and Mobile Developer with{' '}
            <span style={{ color: 'var(--accent-color)', fontWeight: 700 }}>5+ years of experience</span>{' '}
            building scalable, high-performance applications focused on clean architecture and
            seamless usability.
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.75 }}>
            Whether architecting high-concurrency backends, crafting responsive web platforms, or
            developing cross-platform mobile applications, every product is built with long-term
            maintainability and real-world speed in mind.
          </p>
        </div>

        <div
          className="bento-card"
          style={{
            padding: 'clamp(1.75rem, 4vw, 2.5rem)',
            background: 'var(--accent-color)',
            color: '#fff',
            borderColor: 'transparent',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.85 }}>
            Core Focus
          </div>
          <div>
            <div style={{ fontSize: '2.4rem', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: '0.75rem' }}>
              End-to-End Delivery
            </div>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.6, opacity: 0.92 }}>
              From initial product architecture and UI polish to App Store, Play Store, and cloud
              production launches.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Bottom Bento Row: 4 Pillars */}
      <motion.div
        style={{
          y: bottomRowY,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.25rem',
          marginTop: '1.25rem',
        }}
      >
        {masteryCards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55, delay: i * 0.07 }}
            className="bento-card"
            style={{
              padding: '1.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: 'var(--accent-soft)',
                color: 'var(--accent-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {card.icon}
            </div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {card.title}
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {card.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>

      <style>{`
        .about-bento-top {
          display: grid;
          grid-template-columns: 1.55fr 1fr;
          gap: 1.25rem;
        }
        @media (max-width: 860px) {
          .about-bento-top {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
