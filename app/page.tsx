import { AnimatedCounter } from '@/components/animated-counter';
import { AuthorityTicker } from '@/components/authority-ticker';
import { HeroCarousel } from '@/components/hero-carousel';
import { PortfolioGrid } from '@/components/portfolio-grid';
import { ServiceGrid } from '@/components/service-grid';
import { globalNetwork } from '@/components/site-data';

export default function HomePage() {
  return (
    <main>
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="section-container flex flex-wrap items-center justify-between gap-3 py-3">
          <p className="text-sm font-semibold text-safety">Emergencia 24H: +34 900 123 456</p>
          <nav className="flex gap-4 text-sm font-medium text-industrial">
            <a href="#servicios">Líneas de Servicio</a>
            <a href="#trayectoria">Trayectoria</a>
            <a href="#red-global">Red Global</a>
            <a href="#contacto">Contacto</a>
          </nav>
        </div>
      </header>

      <HeroCarousel />
      <ServiceGrid />

      <section id="trayectoria" className="bg-slate-50 py-16">
        <div className="section-container">
          <h2 className="text-3xl font-bold">Más de 40 años salvaguardando la vida en el mar</h2>
          <p className="mt-4 max-w-3xl text-industrial">
            Extinval es sinónimo de seguridad naval a ambos lados del Atlántico, con logística de precisión,
            excelencia certificada y cumplimiento normativo para cada escala.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatedCounter value={40} suffix="+" label="Años de experiencia" />
            <AnimatedCounter value={4} label="Ejes estratégicos globales" />
            <AnimatedCounter value={5} label="Sociedades IACS clave" />
            <AnimatedCounter value={24} suffix="/7" label="Operación de emergencias" />
          </div>
        </div>
      </section>

      <PortfolioGrid />

      <AuthorityTicker />

      <footer id="contacto" className="bg-navy py-12 text-white">
        <div className="section-container grid gap-10 md:grid-cols-2">
          <div id="red-global">
            <h3 className="text-xl font-semibold">Red Global Extinval</h3>
            <ul className="mt-4 space-y-2 text-slate-300">
              {globalNetwork.map((location) => (
                <li key={location}>{location}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Calidad y Certificaciones</h3>
            <p className="mt-4 text-slate-300">ISO 9001:2015 · Safety. Service. Solutions.</p>
            <p className="mt-3 text-slate-300">Contacte con nuestra central de operaciones 24/7.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
