import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import iskconImg from '../assets/projectsImages/ISKCONpilgrimage.jpg';
import bookImg from '../assets/projectsImages/Bookmarathon.jpg';
import expenseSplitterImg from '../assets/projectsImages/expensesplitter.jpg';
import hypekartImg from '../assets/projectsImages/hypekart.jpg';
import huddleImg from '../assets/projectsImages/huddle.jpg';
import expenseTrackerImg from '../assets/projectsImages/expensetracker.jpg';
import ironrootImg from '../assets/projectsImages/ironnrootfitness.png';
import makeawishImg from '../assets/projectsImages/makeawish.png';
import sourceoneImg from '../assets/projectsImages/sourceone.png';
import sourceoneAttendanceImg from '../assets/projectsImages/sourceoneAttendance.webp';
import amsImg from '../assets/projectsImages/ams.png';
import appStoreIcon from '../assets/appstore.png';
import playStoreIcon from '../assets/playstore.png';
import hypernowImg from '../assets/projectsImages/hypernow.png';

const projects = [
  {
    title: 'SourceOne Attendance',
    description:
      'Smart attendance management mobile app and manager dashboard featuring GPS location tracking, selfie check-in/check-out, employee management, live analytics, Excel/PDF report exports, and real-time notifications.',
    tech: ['React Native', 'Firebase', 'GPS & Selfie Auth', 'Manager Dashboard'],
    image: sourceoneAttendanceImg,
    fit: 'contain',
    bg: '#f8f5f6',
    playStore:
      'https://play.google.com/store/apps/details?id=com.sourceone.attendanceapp&pcampaignid=web_share',
  },
  {
    title: 'ISKCON Pilgrimage',
    description:
      'A comprehensive mobile application designed to enhance the pilgrimage experience for devotees. Provides seamless access to temple information, darshan schedules, festival details, and community features.',
    tech: ['React Native', 'Firebase', 'Notify', 'Razorpay'],
    image: iskconImg,
    bg: '#070606',
    playStore: 'https://play.google.com/store/search?q=iskcon+pilgrimage&c=apps&hl=en_IN',
    appStore: 'https://apps.apple.com/in/app/iskcon-pilgrimage/id6503705676',
  },
  {
    title: 'Brihat Mridanga',
    description:
      'A comprehensive mobile application designed to enhance the book marathon experience for devotees, offering seamless access to marathon schedules, tracking, and community features.',
    tech: ['React Native', 'Firebase', 'Notify', 'Razorpay'],
    image: bookImg,
    bg: '#070606',
    playStore: 'https://play.google.com/store/apps/details?id=org.iskblr.brihat.mridanga&hl=en_IN',
    appStore: 'https://apps.apple.com/in/app/brihat-mridanga/id6738488694',
  },
  {
    title: 'Expense Splitter',
    description:
      'Built an expense splitter app to manage shared expenses, calculate balances, and track payments between multiple users in real time.',
    tech: ['React Native', 'Firebase', 'Cloudinary'],
    image: expenseSplitterImg,
    bg: 'linear-gradient(135deg, #0e8b7d 0%, #b8e6ed 100%)',
    github: 'https://github.com/Rohan03march/expenseSpitter',
  },
  {
    title: 'HYPEKART',
    description:
      'Full-featured e-commerce mobile app with authentication, product management, cart, orders and Razorpay payments using Clerk and Supabase.',
    tech: ['React Native', 'Supabase', 'Clerk', 'Razorpay'],
    image: hypekartImg,
    bg: 'linear-gradient(135deg, #dceefb 0%, #cbe3f7 100%)',
    github: 'https://github.com/yourusername/hypekart',
  },
  {
    title: 'Huddle',
    description:
      'Social media application where users can create profiles, share posts, upload images, like and comment on posts, and connect with other users in real time.',
    tech: ['React Native', 'Convex', 'Clerk'],
    image: huddleImg,
    bg: '#080a0f',
    github: 'https://github.com/Rohan03march/Huddle-',
  },
  {
    title: 'Expense Tracker',
    description:
      'Mobile expense tracker helping users record daily expenses, categorize spending, and monitor overall financial activity with a clean interface.',
    tech: ['React Native', 'Firebase', 'Cloudinary'],
    image: expenseTrackerImg,
    bg: '#163a42',
    github: 'https://github.com/Rohan03march/expenseTrackerApp',
  },
  {
    title: 'Ironnrootfitness',
    description:
      'Fitness business website showcasing training programs, services, and contact information so clients can explore plans and connect online.',
    tech: ['React Native', 'Firebase', 'Cloudinary'],
    image: ironrootImg,
    bg: '#0a0a0d',
    github: 'https://github.com/Rohan03march/Ironnrootfitness',
    live: 'https://ironnrootfitness.com',
  },
  {
    title: 'Make a Wish',
    description:
      'Online chocolate e-commerce platform with product browsing, cart management, and integrated Razorpay checkout.',
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'Cloudinary', 'Razorpay'],
    image: makeawishImg,
    bg: '#170e09',
    github: 'https://github.com/Rohan03march/makeawish',
    live: 'https://mymakeawish.vercel.app',
  },
  {
    title: 'Source One',
    description:
      'Corporate website for a manpower and recruitment firm showcasing services, company profile, and client contact workflows.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: sourceoneImg,
    bg: '#140f13',
    github: 'https://github.com/Rohan03march/SourceoneWeb',
    live: 'https://sourceone.in',
  },
  {
    title: 'AMS',
    description:
      'Asset management system web application built with clean UI, real-time data handling, and integrated payment workflows.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'Razorpay'],
    image: amsImg,
    bg: '#131b2e',
    github: 'https://github.com/Rohan03march/AMS',
    live: 'https://assethub-one.vercel.app',
  },
  {
    title: 'HyperNow - Logistics',
    description:
      'Responsive company website for a logistics and quick-commerce platform showcasing services and business solutions.',
    tech: ['React', 'Tailwind CSS', 'EmailJS'],
    image: hypernowImg,
    bg: '#070c18',
    github: 'https://github.com/Rohan03march/Hypernow',
    live: 'https://hypernow.co.in',
  },
];

const actionPillStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.45rem',
  padding: '0.55rem 1rem',
  borderRadius: '999px',
  background: 'var(--primary-color)',
  border: '1px solid var(--border-subtle)',
  color: 'var(--text-primary)',
  fontSize: '0.82rem',
  fontWeight: 600,
  textDecoration: 'none',
  transition: 'background 0.2s ease, border-color 0.2s ease',
};

const ProjectRow = ({ project, index }) => {
  const rowRef = useRef(null);
  const isReversed = index % 2 === 1;

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // Subtle card parallax
  const cardY = useTransform(smoothProgress, [0, 1], [isReversed ? 35 : 20, isReversed ? -35 : -20]);

  return (
    <motion.div style={{ y: cardY }}>
      <motion.div
        ref={rowRef}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="bento-card project-showcase-row"
        style={{
          padding: 'clamp(1.25rem, 3vw, 2rem)',
          display: 'grid',
          gridTemplateColumns: '1.1fr 1fr',
          gap: 'clamp(1.5rem, 4vw, 3rem)',
          alignItems: 'center',
        }}
      >
        {/* Image Frame */}
        <div
          style={{
            order: isReversed ? 2 : 1,
            borderRadius: '16px',
            overflow: 'hidden',
            height: 'clamp(230px, 32vw, 340px)',
            background: project.bg || 'var(--bg-muted)',
            border: '1px solid var(--border-subtle)',
            padding: '0.5rem',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          className="project-showcase-media"
        >
          <img
            src={project.image}
            alt={project.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              borderRadius: '10px',
            }}
          />
        </div>

        {/* Content */}
        <div
          style={{
            order: isReversed ? 1 : 2,
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
          className="project-showcase-content"
        >
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-color)' }}>
            {String(index + 1).padStart(2, '0')}
          </span>

          <h3 style={{ fontSize: 'clamp(1.45rem, 2.8vw, 2rem)', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
            {project.title}
          </h3>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.7 }}>
            {project.description}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.25rem' }}>
            {project.tech.map((t) => (
              <span
                key={t}
                style={{
                  padding: '0.28rem 0.72rem',
                  background: 'var(--primary-color)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '999px',
                  fontSize: '0.76rem',
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                }}
              >
                {t}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '0.6rem' }}>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...actionPillStyle, background: 'var(--btn-solid-bg)', color: 'var(--btn-solid-text)', borderColor: 'transparent' }}
              >
                Live Demo <ExternalLink size={14} />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" style={actionPillStyle}>
                <Github size={14} /> Code
              </a>
            )}
            {project.playStore && (
              <a href={project.playStore} target="_blank" rel="noopener noreferrer" style={actionPillStyle}>
                <img src={playStoreIcon} alt="Play Store" style={{ width: '14px', height: '14px', objectFit: 'contain' }} />
                Play Store
              </a>
            )}
            {project.appStore && (
              <a href={project.appStore} target="_blank" rel="noopener noreferrer" style={actionPillStyle}>
                <img src={appStoreIcon} alt="App Store" style={{ width: '14px', height: '14px', objectFit: 'contain' }} />
                App Store
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = ({ limit }) => {
  const displayedProjects = limit ? projects.slice(0, limit) : projects;

  return (
    <section id="projects" className="section container" style={{ position: 'relative' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '1.5rem',
          marginBottom: '3.5rem',
        }}
      >
        <div>
          <span className="section-label" style={{ display: 'inline-block', marginBottom: '0.75rem' }}>
            Selected Work
          </span>
          <h2
            style={{
              fontSize: 'clamp(2.2rem, 4.8vw, 3.5rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: 'var(--text-primary)',
            }}
          >
            Featured{' '}
            <span className="editorial-serif" style={{ color: 'var(--accent-color)', fontSize: '1.08em' }}>
              projects.
            </span>
          </h2>
        </div>

        {limit && (
          <Link
            to="/projects"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.55rem',
              padding: '0.85rem 1.65rem',
              borderRadius: '999px',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-strong)',
              color: 'var(--text-primary)',
              fontWeight: 600,
              textDecoration: 'none',
              fontSize: '0.9rem',
              transition: 'background 0.2s ease',
            }}
          >
            View All ({projects.length}) <ArrowRight size={16} />
          </Link>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {displayedProjects.map((project, index) => (
          <ProjectRow key={project.title} project={project} index={index} />
        ))}
      </div>

      <style>{`
        @media (max-width: 860px) {
          .project-showcase-row {
            grid-template-columns: 1fr !important;
          }
          .project-showcase-media {
            order: 1 !important;
          }
          .project-showcase-content {
            order: 2 !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
