import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  Mail,
  Github,
  Linkedin,
  Send,
  ArrowUpRight,
  FileText,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Clock,
} from 'lucide-react';
import emailjs from '@emailjs/browser';
import resumeFile from '../assets/RohanResume.pdf';
import LiveISTClock from './LiveISTClock';

const inputStyle = {
  padding: '0.95rem 1.1rem',
  background: 'rgba(255, 255, 255, 0.06)',
  border: '1px solid rgba(255, 255, 255, 0.14)',
  borderRadius: '12px',
  color: '#f6f4ef',
  fontSize: '0.95rem',
  outline: 'none',
  fontFamily: 'var(--font-sans)',
  transition: 'border-color 0.2s ease, background 0.2s ease',
};

const Contact = () => {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle');
  const [errorDetail, setErrorDetail] = useState('');
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    message: '',
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  const cardY = useTransform(smoothProgress, [0, 1], [50, -35]);
  const leftColY = useTransform(smoothProgress, [0, 1], [20, -20]);
  const rightColY = useTransform(smoothProgress, [0, 1], [-15, 25]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorDetail('');

    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setErrorDetail('Email service is not configured. Restart Vite if you just updated .env.');
      setStatus('error');
      setTimeout(() => setStatus('idle'), 6000);
      return;
    }

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, { publicKey: PUBLIC_KEY }).then(
      () => {
        setStatus('success');
        setFormData({ user_name: '', user_email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      },
      (err) => {
        console.error('EmailJS failed:', err);
        setErrorDetail(err?.text || err?.message || 'Something went wrong. Please try again or email directly.');
        setStatus('error');
        setTimeout(() => setStatus('idle'), 6000);
      }
    );
  };

  const socialLinks = [
    { icon: <Github size={17} />, link: 'https://github.com/Rohan03march', label: 'GitHub' },
    { icon: <Linkedin size={17} />, link: 'https://www.linkedin.com/in/rohan-p-200r2002', label: 'LinkedIn' },
  ];

  return (
    <section ref={sectionRef} id="contact" className="section container" style={{ position: 'relative' }}>
      <motion.div
        style={{
          y: cardY,
          background: '#141416',
          border: '1px solid var(--border-subtle)',
          color: '#f4f3ef',
          borderRadius: '32px',
          padding: 'clamp(2rem, 5vw, 4rem)',
          display: 'grid',
          gridTemplateColumns: '1fr 1.05fr',
          gap: 'clamp(2.5rem, 5vw, 4.5rem)',
          alignItems: 'start',
        }}
        className="contact-ink-card"
      >
        {/* Left Info Column */}
        <motion.div style={{ y: leftColY, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
          <div>
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--accent-color)',
                display: 'inline-block',
                marginBottom: '1rem',
              }}
            >
              Contact
            </span>
            <h2
              style={{
                fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.06,
                marginBottom: '1.25rem',
              }}
            >
              Let’s build something{' '}
              <span className="editorial-serif" style={{ color: 'var(--accent-color)', fontSize: '1.08em' }}>
                great
              </span>{' '}
              together.
            </h2>
            <p style={{ color: 'rgba(246, 244, 239, 0.72)', fontSize: '0.98rem', lineHeight: 1.75, maxWidth: '440px', marginBottom: '1.25rem' }}>
              Available for full-stack web, mobile app development, and product consulting. Reach
              out anytime and I’ll get back to you within 24 hours.
            </p>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.85rem',
                color: 'rgba(246, 244, 239, 0.85)',
                marginBottom: '2rem',
                padding: '0.45rem 0.9rem',
                borderRadius: '999px',
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <Clock size={14} style={{ color: 'var(--accent-color)' }} />
              <span>India · <LiveISTClock /></span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <a
                href="mailto:rohanp.dev@gmail.com"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  fontSize: '0.9rem',
                  color: '#0c0c0e',
                  fontWeight: 600,
                  textDecoration: 'none',
                  padding: '0.8rem 1.3rem',
                  background: '#f4f3ef',
                  borderRadius: '999px',
                }}
              >
                <Mail size={16} style={{ color: 'var(--accent-color)' }} /> rohanp.dev@gmail.com
              </a>

              <a
                href={resumeFile}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  fontSize: '0.9rem',
                  color: '#f6f4ef',
                  fontWeight: 600,
                  textDecoration: 'none',
                  padding: '0.8rem 1.3rem',
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  borderRadius: '999px',
                }}
              >
                <FileText size={16} /> Resume <ArrowUpRight size={14} />
              </a>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.link}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    padding: '0.65rem 1.1rem',
                    borderRadius: '999px',
                    background: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    color: '#f6f4ef',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.85rem',
                    fontWeight: 500,
                  }}
                >
                  {social.icon}
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Form Column */}
        <motion.form
          ref={formRef}
          onSubmit={handleSubmit}
          style={{
            y: rightColY,
            display: 'flex',
            flexDirection: 'column',
            gap: '1.15rem',
          }}
        >
          <input
            type="hidden"
            name="subject"
            value={`New Portfolio Message from ${formData.user_name || 'Visitor'}`}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            <label style={{ fontSize: '0.84rem', fontWeight: 500, color: 'rgba(246, 244, 239, 0.8)' }}>
              Name
            </label>
            <input
              type="text"
              name="user_name"
              value={formData.user_name}
              onChange={handleChange}
              placeholder="Your name"
              required
              style={inputStyle}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            <label style={{ fontSize: '0.84rem', fontWeight: 500, color: 'rgba(246, 244, 239, 0.8)' }}>
              Email
            </label>
            <input
              type="email"
              name="user_email"
              value={formData.user_email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              style={inputStyle}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            <label style={{ fontSize: '0.84rem', fontWeight: 500, color: 'rgba(246, 244, 239, 0.8)' }}>
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your project..."
              rows={4}
              required
              style={{ ...inputStyle, resize: 'vertical' }}
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            style={{
              padding: '0.95rem 1.5rem',
              background: 'var(--accent-color)',
              color: '#fff',
              border: 'none',
              borderRadius: '999px',
              fontWeight: 600,
              fontSize: '0.94rem',
              cursor: status === 'sending' ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.55rem',
              opacity: status === 'sending' ? 0.7 : 1,
              marginTop: '0.35rem',
            }}
          >
            {status === 'sending' ? (
              <>
                <Loader2 size={17} className="animate-spin" /> Sending...
              </>
            ) : status === 'success' ? (
              <>
                <CheckCircle2 size={17} /> Message Sent
              </>
            ) : status === 'error' ? (
              <>
                <AlertCircle size={17} /> Failed to Send
              </>
            ) : (
              <>
                <Send size={16} /> Send Message
              </>
            )}
          </button>

          <AnimatePresence>
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{
                  padding: '0.8rem 1rem',
                  background: 'rgba(34, 197, 94, 0.14)',
                  border: '1px solid rgba(34, 197, 94, 0.3)',
                  color: '#86efac',
                  fontSize: '0.85rem',
                  textAlign: 'center',
                  borderRadius: '12px',
                }}
              >
                Thanks! Your message has been sent.
              </motion.div>
            )}
            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{
                  padding: '0.8rem 1rem',
                  background: 'rgba(239, 68, 68, 0.14)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: '#fca5a5',
                  fontSize: '0.85rem',
                  textAlign: 'center',
                  borderRadius: '12px',
                }}
              >
                {errorDetail || 'Something went wrong. Please try again or email directly.'}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.form>
      </motion.div>

      <style>{`
        @media (max-width: 900px) {
          .contact-ink-card {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
