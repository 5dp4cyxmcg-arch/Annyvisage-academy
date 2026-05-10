import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Anny Visage Anna Derekon — курс по макияжу с нуля',
  description: 'Онлайн-курс по макияжу Anny Visage Anna Derekon: теория, практика, проверка работ и первые образы для портфолио.',
  openGraph: { title: 'Anny Visage Anna Derekon — курс по макияжу с нуля', description: 'Онлайн-курс по макияжу Anny Visage Anna Derekon: теория, практика, проверка работ и первые образы для портфолио.', images: ['/images/og/og-image.png'], type: 'website' }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang='ru'><body>{children}</body></html>;
}
