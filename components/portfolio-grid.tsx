'use client';

import { motion } from 'framer-motion';
import { portfolioItems } from './site-data';

export function PortfolioGrid() {
  return (
    <section className="py-16">
      <div className="section-container">
        <h2 className="text-3xl font-bold">Capacidades técnicas destacadas</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioItems.map((item, index) => (
            <motion.article
              key={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.35 }}
              className="rounded-2xl bg-navy p-6 text-white"
            >
              <p className="text-lg font-semibold">{item}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
