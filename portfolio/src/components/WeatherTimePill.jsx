import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Cloud, CloudRain, CloudLightning, Moon, Wind } from 'lucide-react';
import LiveISTClock from './LiveISTClock';

export const getWeatherMood = (weather) => {
  if (!weather) return 'sunny';
  const { code, isDay, temp } = weather;
  if (code >= 95) return 'storm';
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
  if (temp <= 20) return 'cold';
  if (code === 2 || code === 3 || code === 45 || code === 48) return 'cloudy';
  if (isDay === 0) return 'night';
  return 'sunny';
};

export const moodStyles = {
  sunny: {
    bg: 'rgba(251, 191, 36, 0.1)',
    border: 'rgba(251, 191, 36, 0.32)',
    iconColor: '#f59e0b',
    heroShade: 'radial-gradient(circle, rgba(251, 191, 36, 0.13) 0%, rgba(224, 108, 72, 0.04) 55%, transparent 75%)',
    label: 'Clear',
  },
  cold: {
    bg: 'rgba(103, 232, 249, 0.1)',
    border: 'rgba(103, 232, 249, 0.32)',
    iconColor: '#67e8f9',
    heroShade: 'radial-gradient(circle, rgba(103, 232, 249, 0.13) 0%, rgba(56, 189, 248, 0.03) 55%, transparent 75%)',
    label: 'Cool Breeze',
  },
  cloudy: {
    bg: 'rgba(148, 163, 184, 0.12)',
    border: 'rgba(148, 163, 184, 0.3)',
    iconColor: '#94a3b8',
    heroShade: 'radial-gradient(circle, rgba(148, 163, 184, 0.12) 0%, transparent 75%)',
    label: 'Cloudy',
  },
  rain: {
    bg: 'rgba(56, 189, 248, 0.12)',
    border: 'rgba(56, 189, 248, 0.35)',
    iconColor: '#38bdf8',
    heroShade: 'radial-gradient(circle, rgba(56, 189, 248, 0.14) 0%, rgba(30, 64, 175, 0.04) 55%, transparent 75%)',
    label: 'Rainy',
  },
  storm: {
    bg: 'rgba(129, 140, 248, 0.14)',
    border: 'rgba(129, 140, 248, 0.38)',
    iconColor: '#818cf8',
    heroShade: 'radial-gradient(circle, rgba(129, 140, 248, 0.15) 0%, rgba(30, 27, 75, 0.05) 55%, transparent 75%)',
    label: 'Storm',
  },
  night: {
    bg: 'rgba(99, 102, 241, 0.12)',
    border: 'rgba(99, 102, 241, 0.3)',
    iconColor: '#818cf8',
    heroShade: 'radial-gradient(circle, rgba(99, 102, 241, 0.13) 0%, transparent 75%)',
    label: 'Clear Night',
  },
};

const WeatherIcon = ({ mood, color }) => {
  if (mood === 'rain') {
    return (
      <motion.span
        animate={{ y: [0, 1.5, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ display: 'inline-flex', color }}
      >
        <CloudRain size={15} />
      </motion.span>
    );
  }
  if (mood === 'storm') {
    return (
      <motion.span
        animate={{ opacity: [1, 0.45, 1] }}
        transition={{ duration: 1.2, repeat: Infinity }}
        style={{ display: 'inline-flex', color }}
      >
        <CloudLightning size={15} />
      </motion.span>
    );
  }
  if (mood === 'cold') {
    return (
      <motion.span
        animate={{ x: [-1.5, 2, -1.5] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ display: 'inline-flex', color }}
      >
        <Wind size={15} />
      </motion.span>
    );
  }
  if (mood === 'cloudy') {
    return (
      <motion.span
        animate={{ x: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ display: 'inline-flex', color }}
      >
        <Cloud size={15} />
      </motion.span>
    );
  }
  if (mood === 'night') {
    return (
      <span style={{ display: 'inline-flex', color }}>
        <Moon size={14} />
      </span>
    );
  }
  return (
    <motion.span
      animate={{ rotate: 360 }}
      transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      style={{ display: 'inline-flex', color }}
    >
      <Sun size={15} />
    </motion.span>
  );
};

const WeatherTimePill = ({ weather }) => {
  const mood = getWeatherMood(weather);
  const themeStyle = moodStyles[mood];
  const isWet = mood === 'rain' || mood === 'storm';

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      title={weather ? `Bengaluru: ${themeStyle.label}, ${weather.temp}°C` : 'Bengaluru, India'}
      style={{
        position: 'relative',
        overflow: 'hidden',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.55rem',
        padding: '0.44rem 1rem',
        background: weather ? themeStyle.bg : 'var(--bg-surface)',
        border: `1px solid ${weather ? themeStyle.border : 'var(--border-subtle)'}`,
        borderRadius: '999px',
        fontSize: '0.82rem',
        fontWeight: 600,
        color: 'var(--text-primary)',
        marginBottom: '1.85rem',
        transition: 'background 0.4s ease, border-color 0.4s ease',
      }}
    >
      {isWet && (
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
          {[14, 34, 56, 74, 88].map((leftPct, i) => (
            <motion.span
              key={leftPct}
              animate={{ y: [-12, 36], opacity: [0, 0.7, 0] }}
              transition={{
                duration: 0.9 + (i % 2) * 0.25,
                repeat: Infinity,
                delay: i * 0.22,
                ease: 'linear',
              }}
              style={{
                position: 'absolute',
                left: `${leftPct}%`,
                top: 0,
                width: '1.5px',
                height: '9px',
                borderRadius: '999px',
                background: themeStyle.iconColor,
              }}
            />
          ))}
        </div>
      )}

      {weather ? (
        <WeatherIcon mood={mood} color={themeStyle.iconColor} />
      ) : (
        <span
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#22c55e',
          }}
        />
      )}

      <span style={{ position: 'relative', zIndex: 1 }}>
        Bengaluru, India
        {weather ? ` · ${weather.temp}°C` : ''} · <LiveISTClock />
      </span>
    </motion.div>
  );
};

export default WeatherTimePill;
