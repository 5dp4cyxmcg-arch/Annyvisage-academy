import { cn } from '@/lib/cn';

export const GlassCard = ({ className, children }: React.PropsWithChildren<{ className?: string }>) => (
  <div className={cn('rounded-2xl border border-white/45 bg-white/55 p-6 shadow-lg backdrop-blur-md transition hover:-translate-y-1', className)}>{children}</div>
);
