'use client';

import { useEffect, useState } from 'react';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  label: string;
}

export function AnimatedCounter({ value, suffix = '', label }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const step = Math.ceil(value / 60);
    const timer = setInterval(() => {
      current += step;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, 24);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-card">
      <p className="text-4xl font-black text-navy">
        {count}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-industrial">{label}</p>
    </div>
  );
}
