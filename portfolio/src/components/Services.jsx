import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Globe, Smartphone, Server } from 'lucide-react';

const services = [
  {
    num: '01',
    icon: <Globe size={22} />,
    title: 'Web Platforms',
    desc: 'Building scalable, SEO-friendly web applications using React, Next.js, Node.js, and modern cloud services.',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
  },
  {
    num: '02',
    icon: <Smartphone size={22} />,
    title: 'Mobile Apps',
    desc: 'Developing smooth cross-platform iOS and Android apps with React Native and Expo, built for real-world performance.',
    tags: ['React Native', 'Expo', 'App Store', 'Play Store'],
  },
  {
    num: '03',
    icon: <Server size={22} />,
    title: 'Backend Systems',
    desc: 'Designing reliable APIs, databases, authentication flows, payment gateways, and cloud deployments.',
    tags: ['Node.js', 'Firebase', 'Supabase', 'MongoDB'],
  },
];

const Services = () => {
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

  const leftHeaderY = useTransform(smoothProgress, [0, 1], [30, -30]);
  const rightStackY = useTransform(smoothProgress, [0, 1], [65, -65]);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="section container"
      style={{ position: 'relative' }}
    >
      <div className="services-split">
        {/* Sticky Left Column */}
        <motion.div className="services-sticky" style={{ y: leftHeaderY }}>
          <span className="section-label" style={{ display: 'inline-block', marginBottom: '0.85rem' }}>
            Capabilities
          </span>
          <h2
            style={{
              fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
              color: 'var(--text-primary)',
              marginBottom: '1.25rem',
            }}
          >
            What I{' '}
            <span className="editorial-serif" style={{ color: 'var(--accent-color)', fontSize: '1.08em' }}>
              build
            </span>{' '}
            for teams & founders.
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.7, maxWidth: '400px' }}>
            Focused on shipping fast, maintainable software with clean interfaces and dependable
            infrastructure.
          </p>
        </motion.div>

        {/* Scrolling Right Editorial Rows */}
        <motion.div style={{ y: rightStackY, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="bento-card"
              style={{ padding: 'clamp(1.75rem, 4vw, 2.5rem)' }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1.25rem',
                }}
              >
                <span
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: 'var(--accent-color)',
                  }}
                >
                  {service.num}
                </span>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: 'var(--bg-muted)',
                    color: 'var(--text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {service.icon}
                </div>
              </div>

              <h3 style={{ fontSize: '1.45rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.65rem' }}>
                {service.title}
              </h3>

              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.96rem', marginBottom: '1.25rem' }}>
                {service.desc}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      padding: '0.3rem 0.75rem',
                      borderRadius: '999px',
                      background: 'var(--primary-color)',
                      border: '1px solid var(--border-subtle)',
                      fontSize: '0.78rem',
                      fontWeight: 500,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .services-split {
          display: grid;
          grid-template-columns: 0.9fr 1.25fr;
          gap: clamp(2.5rem, 6vw, 5rem);
          align-items: start;
        }
        .services-sticky {
          position: sticky;
          top: 7rem;
        }
        @media (max-width: 900px) {
          .services-split {
            grid-template-columns: 1fr;
          }
          .services-sticky {
            position: static;
          }
        }
      `}</style>
    </section>
  );
};

export default Services;
