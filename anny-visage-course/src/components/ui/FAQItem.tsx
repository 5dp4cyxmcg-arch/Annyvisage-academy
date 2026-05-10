'use client';
import { useState } from 'react';

export const FAQItem = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-white/40 bg-white/60">
      <button aria-expanded={open} className="w-full p-4 text-left font-medium" onClick={() => setOpen((v) => !v)}>{q}</button>
      {open && <p className="px-4 pb-4 text-sm text-deepBrown/80">{a}</p>}
    </div>
  );
};
