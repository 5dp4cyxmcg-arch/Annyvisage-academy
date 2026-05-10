'use client';
import Link from 'next/link';
import { navigation } from '@/data/navigation';
import { MobileMenu } from './MobileMenu';

export const Header = () => (
  <header className="sticky top-0 z-50 border-b border-white/30 bg-warmIvory/70 backdrop-blur">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
      <Link href="/" className="font-semibold">Anny Visage</Link>
      <nav className="hidden gap-5 md:flex">{navigation.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
      <a href="#lead" className="hidden rounded-lg bg-deepBrown px-4 py-2 text-white md:block">Записаться</a>
      <MobileMenu />
    </div>
  </header>
);
