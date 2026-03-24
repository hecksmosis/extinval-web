'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { heroSlides } from './site-data';

export function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % heroSlides.length);
    }, 5500);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-navy py-20 text-white">
      <div className="section-container">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-safety">Extinval Group</p>
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl">{heroSlides[active].title}</h1>
          <p className="mt-6 max-w-3xl text-lg text-slate-200">{heroSlides[active].subtitle}</p>
        </motion.div>
      </div>
    </section>
  );
}
