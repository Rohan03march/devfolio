import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Building2, Calendar, Briefcase } from 'lucide-react';

const experiences = [
  {
    company: 'Itechpiller',
    role: 'Full Stack Web & Mobile Developer',
    period: 'Jul 2026 – Present',
    type: 'Current',
    current: true,
    description:
      'Building a comprehensive healthcare platform across both web and mobile applications, focusing on seamless patient and provider workflows, responsive UI, and reliable real-time backend architecture.',
    tags: ['React Native', 'React', 'Healthcare', 'Web & Mobile', 'Real-time APIs'],
  },
  {
    company: 'Source One',
    role: 'Full Stack Developer',
    period: 'Sep 2024 – Present',
    type: 'Full-Time',
    current: true,
    description:
      'Working on a full-stack job platform with dashboards, employee management, and recruiter workflows. Integrated Firebase Auth, Firestore, Storage, and improved UI/UX performance and responsiveness.',
    tags: ['React', 'Firebase Auth', 'Firestore', 'Dashboards', 'Storage'],
  },
  {
    company: 'ISKCON Bangalore',
    role: 'Full Stack App & Web Developer',
    period: 'Jul 2024 – Jan 2025',
    type: 'Full-Time',
    current: false,
    description:
      'Built SEO-optimized full-stack websites and event platforms handling thousands of users. Implemented Firebase Authentication, Cloud Functions, and improved performance reducing load time by 40%.',
    tags: ['React Native', 'Next.js', 'Cloud Functions', 'SEO', '40% Faster Load'],
  },
  {
    company: 'Skill Box',
    role: 'React Native Developer',
    period: 'Jan 2021 – Jul 2022',
    type: 'Freelance',
    current: false,
    description:
      'Developed and deployed cross-platform mobile apps using React Native and Expo. Integrated payments, push notifications, analytics, and optimized app performance and stability.',
    tags: ['React Native', 'Expo', 'Payments', 'Push Notifications', 'Analytics'],
  },
  {
    company: 'HealthKart',
    role: 'UX/UI Developer',
    period: 'Jan 2021 – Apr 2023',
    type: 'Freelance',
    current: false,
    description:
      'Built responsive product pages and UI components for e-commerce platforms like Amazon, Myntra, and Flipkart, improving conversions and mobile user experience.',
    tags: ['HTML/CSS', 'JavaScript', 'E-Commerce UI', 'Responsive Design'],
  },
];

const Experience = () => {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const { scrollYProgress: lineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });

  const smoothSection = useSpring(sectionProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  const smoothLine = useSpring(lineProgress, {
    stiffness: 100,
    damping: 26,
    restDelta: 0.001,
  });

  const headerY = useTransform(smoothSection, [0, 1], [20, -20]);

  return (
    <section ref={sectionRef} id="experience" className="section container" style={{ position: 'relative' }}>
      {/* Header */}
      <motion.div style={{ marginBottom: '3.75rem', y: headerY, maxWidth: '720px' }}>
        <span className="section-label" style={{ display: 'inline-block', marginBottom: '0.75rem' }}>
          Career
        </span>
        <h2
          style={{
            fontSize: 'clamp(2.2rem, 4.8vw, 3.5rem)',
            fontWeight: 800,
            color: 'var(--text-primary)',
            letterSpacing: '-0.03em',
            marginBottom: '0.85rem',
          }}
        >
          Work{' '}
          <span className="editorial-serif" style={{ color: 'var(--accent-color)', fontSize: '1.08em' }}>
            experience.
          </span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.02rem', lineHeight: 1.7 }}>
          5+ years building production web platforms, cross-platform mobile apps, and scalable
          user experiences across startups and enterprise teams.
        </p>
      </motion.div>

      {/* Timeline */}
      <div
        ref={timelineRef}
        style={{
          position: 'relative',
          maxWidth: '980px',
          paddingLeft: 'clamp(1.75rem, 4vw, 3rem)',
        }}
      >
        {/* Background Line */}
        <div
          style={{
            position: 'absolute',
            left: '6px',
            top: '1.8rem',
            bottom: '1.8rem',
            width: '2px',
            background: 'var(--border-subtle)',
          }}
        />

        {/* Animated Progress Line */}
        <motion.div
          style={{
            position: 'absolute',
            left: '6px',
            top: '1.8rem',
            bottom: '1.8rem',
            width: '2px',
            background: 'linear-gradient(180deg, var(--accent-color), rgba(224, 108, 72, 0.25))',
            transformOrigin: 'top',
            scaleY: smoothLine,
          }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company + exp.period}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              style={{ position: 'relative' }}
            >
              {/* Timeline Node Dot */}
              <div
                style={{
                  position: 'absolute',
                  left: 'calc(-1 * clamp(1.75rem, 4vw, 3rem) + 1px)',
                  top: '1.85rem',
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  background: exp.current ? 'var(--accent-color)' : 'var(--primary-color)',
                  border: '2px solid var(--accent-color)',
                  boxShadow: exp.current ? '0 0 14px rgba(224, 108, 72, 0.6)' : 'none',
                  zIndex: 2,
                }}
              />

              <div
                className="bento-card"
                style={{
                  padding: 'clamp(1.5rem, 3.5vw, 2.25rem)',
                  borderColor: exp.current ? 'rgba(224, 108, 72, 0.28)' : 'var(--border-subtle)',
                }}
              >
                {/* Top Meta Row */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    flexWrap: 'wrap',
                    gap: '0.9rem',
                    marginBottom: '1rem',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: 'var(--accent-color)',
                        marginBottom: '0.4rem',
                      }}
                    >
                      <Calendar size={14} />
                      <span>{exp.period}</span>
                      {exp.current && (
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            padding: '0.15rem 0.55rem',
                            borderRadius: '999px',
                            background: 'rgba(34, 197, 94, 0.14)',
                            color: '#4ade80',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            marginLeft: '0.25rem',
                          }}
                        >
                          <span
                            style={{
                              width: '6px',
                              height: '6px',
                              borderRadius: '50%',
                              background: '#22c55e',
                            }}
                          />
                          Active
                        </span>
                      )}
                    </div>

                    <h3
                      style={{
                        fontSize: 'clamp(1.2rem, 2.5vw, 1.48rem)',
                        fontWeight: 800,
                        color: 'var(--text-primary)',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {exp.role}
                    </h3>
                  </div>

                  {/* Company & Type Pills */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        padding: '0.42rem 0.9rem',
                        borderRadius: '999px',
                        background: 'var(--primary-color)',
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-primary)',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                      }}
                    >
                      <Building2 size={14} style={{ color: 'var(--accent-color)' }} />
                      {exp.company}
                    </span>

                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        padding: '0.42rem 0.8rem',
                        borderRadius: '999px',
                        background: 'var(--accent-soft)',
                        color: 'var(--accent-color)',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                      }}
                    >
                      <Briefcase size={12} />
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p
                  style={{
                    color: 'var(--text-secondary)',
                    lineHeight: 1.75,
                    fontSize: '0.96rem',
                    marginBottom: '1.25rem',
                  }}
                >
                  {exp.description}
                </p>

                {/* Tech & Highlight Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: '0.28rem 0.72rem',
                        borderRadius: '999px',
                        background: 'var(--primary-color)',
                        border: '1px solid var(--border-subtle)',
                        fontSize: '0.76rem',
                        fontWeight: 500,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
