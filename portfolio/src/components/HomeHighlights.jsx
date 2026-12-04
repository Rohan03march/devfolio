import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, Sparkles, Gauge, Compass, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MiniatureDumpTruck, MiniatureBarrier } from './Miniatures';

const stats = [
  { value: '5+', label: 'Years Experience', sub: 'Full-stack web & mobile' },
  { value: '11+', label: 'Shipped Products', sub: 'Play Store, App Store & Web' },
  { value: '40%', label: 'Load Time Cut', sub: 'Performance-first builds' },
  { value: '<24h', label: 'Response Time', sub: 'Direct & transparent comms' },
];

const principles = [
  {
    num: '01',
    icon: <Compass size={20} />,
    title: 'Clarity First',
    desc: 'Every product starts with clean system design, intuitive flows, and maintainable code rather than unnecessary complexity.',
  },
  {
    num: '02',
    icon: <Gauge size={20} />,
    title: 'Built for Speed',
    desc: 'Smooth 60fps mobile interactions, optimized web bundles, and responsive real-time APIs that feel effortless to use.',
  },
  {
    num: '03',
    icon: <Rocket size={20} />,
    title: 'End-to-End Ownership',
    desc: 'From architecture and UI polish to cloud deployment, payment gateways, and store launches — handled start to finish.',
  },
];

const HomeHighlights = () => {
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

  const statsY = useTransform(smoothProgress, [0, 1], [35, -35]);
  const principlesY = useTransform(smoothProgress, [0, 1], [50, -30]);

  return (
    <section ref={sectionRef} className="section container" style={{ position: 'relative' }}>
      {/* Impact Stats Bento Row */}
      <motion.div
        style={{
          y: statsY,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '1.25rem',
          marginBottom: '4.5rem',
        }}
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            whileHover={{ y: -4 }}
            className="bento-card"
            style={{ padding: '1.75rem' }}
          >
            <div
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 2.75rem)',
                fontWeight: 800,
                letterSpacing: '-0.04em',
                color: 'var(--accent-color)',
                lineHeight: 1,
                marginBottom: '0.55rem',
              }}
            >
              {stat.value}
            </div>
            <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
              {stat.label}
            </div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {stat.sub}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* How I Build Header */}
      <div style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <span className="section-label" style={{ display: 'inline-block', marginBottom: '0.65rem' }}>
            Approach
          </span>
          <h2
            style={{
              fontSize: 'clamp(2rem, 4.5vw, 3.2rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: 'var(--text-primary)',
            }}
          >
            How I{' '}
            <span className="editorial-serif" style={{ color: 'var(--accent-color)', fontSize: '1.08em' }}>
              build
            </span>{' '}
            products.
          </h2>
        </div>

        <div style={{ position: 'relative', paddingRight: '130px' }}>
          <MiniatureDumpTruck travel={105} />
        </div>
      </div>

      {/* 3 Principles Grid */}
      <motion.div
        style={{
          y: principlesY,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          marginBottom: '4.5rem',
        }}
      >
        {principles.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            className="bento-card"
            style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--accent-color)' }}>
                {item.num}
              </span>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '11px',
                  background: 'var(--accent-soft)',
                  color: 'var(--accent-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {item.icon}
              </div>
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {item.title}
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.68 }}>
              {item.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Explorer Callout */}
      <div
        className="bento-card"
        style={{
          padding: 'clamp(1.75rem, 4vw, 3rem)',
          background: 'var(--bg-muted)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.75rem',
          position: 'relative',
          overflow: 'visible',
        }}
      >
        <MiniatureBarrier style={{ top: '-22px', right: '28px' }} />

        <div style={{ maxWidth: '540px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'var(--accent-color)', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            <Sparkles size={14} /> Explore More
          </div>
          <h3 style={{ fontSize: 'clamp(1.45rem, 3vw, 2.1rem)', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
            Have a project or role in mind?
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.65 }}>
            Browse shipped apps, check transparent freelance pricing, or reach out directly.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <Link
            to="/projects"
            style={{
              padding: '0.85rem 1.5rem',
              borderRadius: '999px',
              background: 'var(--btn-solid-bg)',
              color: 'var(--btn-solid-text)',
              fontWeight: 600,
              fontSize: '0.9rem',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
            }}
          >
            View Projects <ArrowRight size={15} />
          </Link>

          <Link
            to="/freelance"
            style={{
              padding: '0.85rem 1.5rem',
              borderRadius: '999px',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-strong)',
              color: 'var(--text-primary)',
              fontWeight: 600,
              fontSize: '0.9rem',
              textDecoration: 'none',
            }}
          >
            Freelance Pricing
          </Link>

          <Link
            to="/contact"
            style={{
              padding: '0.85rem 1.5rem',
              borderRadius: '999px',
              background: 'var(--accent-color)',
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '0.9rem',
              textDecoration: 'none',
            }}
          >
            Let’s Talk
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeHighlights;
