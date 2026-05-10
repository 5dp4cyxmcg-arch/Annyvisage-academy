import { cn } from '@/lib/cn';
export const Textarea = (props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => <textarea className={cn('w-full rounded-lg border border-deepBrown/20 bg-white/80 px-3 py-2')} {...props} />;
