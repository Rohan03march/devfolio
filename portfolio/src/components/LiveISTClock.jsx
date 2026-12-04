import React, { useState, useEffect } from 'react';

const formatIST = (showSeconds = true) => {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    ...(showSeconds ? { second: '2-digit' } : {}),
    hour12: true,
  }).format(new Date());
};

const LiveISTClock = ({ showSeconds = true, style = {} }) => {
  const [time, setTime] = useState(() => formatIST(showSeconds));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(formatIST(showSeconds));
    }, 1000);
    return () => clearInterval(interval);
  }, [showSeconds]);

  return (
    <span style={{ fontVariantNumeric: 'tabular-nums', ...style }}>
      {time} IST
    </span>
  );
};

export default LiveISTClock;
