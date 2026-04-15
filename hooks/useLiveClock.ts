'use client';

import { useEffect, useState } from 'react';

export function useLiveClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    function update() {
      const d = new Date();
      const t = d.toLocaleTimeString('en-US', { hour12: false });
      const offset = -d.getTimezoneOffset() / 60;
      setTime(`${t} · UTC${offset >= 0 ? '+' : ''}${offset}`);
    }
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}
