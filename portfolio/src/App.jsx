import React, { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Lenis from 'lenis';
import Navigation from './components/Navigation';
import ThemeTearOverlay from './components/ThemeTearOverlay';
import LiveISTClock from './components/LiveISTClock';
import Home from './pages/Home';
import ProjectsPage from './pages/ProjectsPage';
import FreelancePage from './pages/FreelancePage';
import About from './components/About';
import Services from './components/Services';
import Experience from './components/Experience';
import Contact from './components/Contact';
import './App.css';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);
  return null;
};

const PageScreen = ({ children }) => (
  <motion.main
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    style={{
      paddingTop: 'clamp(4.5rem, 8vh, 6rem)',
      minHeight: 'calc(100vh - 85px)',
    }}
  >
    {children}
  </motion.main>
);

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'dark';
  });
  const [tearState, setTearState] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const handleToggleTheme = (e) => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const rect = e?.currentTarget?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 60;
    const y = rect ? rect.top + rect.height / 2 : 40;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    if (document.startViewTransition) {
      const transition = document.startViewTransition(() => {
        document.documentElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('portfolio-theme', nextTheme);
        flushSync(() => setTheme(nextTheme));
      });

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 620,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      });
      return;
    }

    setTearState({ id: Date.now(), x, y, maxRadius, toTheme: nextTheme });
    setTimeout(() => setTheme(nextTheme), 260);
    setTimeout(() => setTearState(null), 650);
  };

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
      smoothTouch: false,
      touchMultiplier: 1.8,
      infinite: false,
    });

    window.__lenis = lenis;

    lenis.on('scroll', () => {
      window.dispatchEvent(new Event('scroll'));
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="app-container" style={{ background: 'var(--primary-color)', minHeight: '100vh' }}>
        <ThemeTearOverlay tearState={tearState} />
        <Navigation theme={theme} onToggleTheme={handleToggleTheme} />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<PageScreen><About /></PageScreen>} />
          <Route path="/services" element={<PageScreen><Services /></PageScreen>} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/experience" element={<PageScreen><Experience /></PageScreen>} />
          <Route path="/contact" element={<PageScreen><Contact /></PageScreen>} />
          <Route path="/freelance" element={<FreelancePage />} />
        </Routes>

        <footer
          style={{
            textAlign: 'center',
            padding: '2.5rem 2rem',
            borderTop: '1px solid var(--border-subtle)',
            color: 'var(--text-secondary)',
            fontSize: '0.88rem',
            background: 'var(--primary-color)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem 1.25rem',
          }}
        >
          <span>© {new Date().getFullYear()} Rohan P · Full-Stack & Mobile Developer</span>
          <span style={{ opacity: 0.4 }}>·</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
            India · <LiveISTClock />
          </span>
        </footer>
      </div>
    </Router>
  );
}

export default App;
