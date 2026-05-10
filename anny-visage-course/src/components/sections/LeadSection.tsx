'use client';
import { useForm } from 'react-hook-form';
import { leadSchema, type LeadFormValues } from '@/lib/validation';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { sanitizeText } from '@/lib/sanitize';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { useState } from 'react';

export const LeadSection = () => {
  const [message, setMessage] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LeadFormValues>()
  const onSubmit = async (data: LeadFormValues) => {
    const parsed = leadSchema.safeParse(data);
    if (!parsed.success) { setMessage('Проверьте корректность полей формы.'); return; }
    const payload = { ...parsed.data, name: sanitizeText(data.name,80), contact: sanitizeText(data.contact,120), comment: sanitizeText(data.comment || '',500) };
    const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const json = await res.json(); setMessage(json.message || 'Готово');
  };
  return <section id='lead' className='py-14'><SectionTitle title='Оставьте заявку на курс' subtitle='Заполните форму, чтобы получить детали программы, формат обучения и ближайшие даты старта.'/><form onSubmit={handleSubmit(onSubmit)} className='grid gap-3 rounded-2xl border border-white/40 bg-white/60 p-6'><label>Имя<Input {...register('name')} /></label>{errors.name && <p>{errors.name.message}</p>}<label>Email<Input type='email' {...register('email')} /></label><label>Телефон или Telegram<Input {...register('contact')} /></label><label>Тариф<Select {...register('plan')}><option value=''>Выберите тариф</option><option value='Basic'>Basic</option><option value='Pro'>Pro</option></Select></label><input type='text' className='hidden' tabIndex={-1} autoComplete='off' {...register('website')} /><label>Комментарий<Textarea {...register('comment')} /></label><Button disabled={isSubmitting} type='submit'>Отправить заявку</Button>{message && <p>{message}</p>}</form><p className='mt-3 text-sm'>Курс помогает выстроить систему, но не обещает гарантированный заработок.</p></section>;
};
