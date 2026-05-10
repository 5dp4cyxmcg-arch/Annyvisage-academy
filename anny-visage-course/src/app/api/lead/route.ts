import { NextRequest, NextResponse } from 'next/server';
import { leadSchema } from '@/lib/validation';
import { checkRateLimit } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for') ?? 'unknown';
  if (!checkRateLimit(ip)) return NextResponse.json({ message: 'Слишком много запросов.' }, { status: 429 });
  const body = await req.json();
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ message: 'Невалидные данные формы.' }, { status: 400 });
  if (parsed.data.website) return NextResponse.json({ message: 'Заявка отклонена.' }, { status: 200 });
  const endpoint = process.env.LEAD_API_ENDPOINT;
  if (!endpoint) return NextResponse.json({ message: 'Заявка подготовлена. Подключите API endpoint для отправки данных.' });
  try {
    const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(parsed.data) });
    if (!r.ok) return NextResponse.json({ message: 'Ошибка отправки заявки. Попробуйте позже.' }, { status: 502 });
    return NextResponse.json({ message: 'Заявка отправлена. Мы свяжемся с вами.' });
  } catch {
    return NextResponse.json({ message: 'Сервис временно недоступен.' }, { status: 500 });
  }
}
