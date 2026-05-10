import { z } from 'zod';

export const leadSchema = z.object({
  name: z.string().min(2, 'Минимум 2 символа').max(80),
  email: z.string().email('Введите корректный email').max(120),
  contact: z.string().min(3, 'Укажите телефон или Telegram').max(120),
  plan: z.enum(['Basic', 'Pro'], { required_error: 'Выберите тариф' }),
  comment: z.string().max(500, 'Максимум 500 символов').optional(),
  website: z.string().optional()
});

export type LeadFormValues = z.infer<typeof leadSchema>;
