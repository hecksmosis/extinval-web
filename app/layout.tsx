import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Extinval Group | Seguridad Marítima e Industrial',
  description:
    'Soluciones integrales en seguridad marítima e industrial con cobertura estratégica global.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
