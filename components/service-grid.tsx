'use client';

import { motion } from 'framer-motion';
import { services } from './site-data';

export function ServiceGrid() {
  return (
    <section id="servicios" className="py-16">
      <div className="section-container">
        <h2 className="text-3xl font-bold">Líneas de Servicio</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <motion.a
              key={service.name}
              href="#"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-navy"
            >
              <h3 className="text-xl font-semibold text-navy">{service.name}</h3>
              <p className="mt-3 text-sm text-industrial">{service.desc}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
