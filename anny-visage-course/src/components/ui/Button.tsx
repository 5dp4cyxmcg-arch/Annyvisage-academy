import { cn } from '@/lib/cn';

export const Button = ({ className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button className={cn('rounded-xl bg-deepBrown px-5 py-3 font-medium text-white transition hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deepBrown', className)} {...props} />
);
