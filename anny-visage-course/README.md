# Anny Visage Anna Derekon

Премиальный лендинг онлайн-курса по макияжу (Next.js + TypeScript + Tailwind).

## Запуск
```bash
npm install
npm run dev
npm run build
```

## Структура
- `src/app` — страницы, API route
- `src/components` — UI, layout, секции
- `src/data` — контент курса, FAQ, цены, навигация
- `src/lib` — утилиты (`sanitize`, `rate-limit`, `validation`)
- `public/images` — локальные изображения
- `public/fonts` — локальные шрифты

## Где менять контент
- Фото преподавателя: `public/images/teacher/anna-derekon.jpg`
- Цены: `src/data/pricing.ts`
- Программа: `src/data/course.ts`
- FAQ: `src/data/faq.ts`

## Подключение API заявок
1. Скопируйте `.env.example` в `.env.local`
2. Укажите `LEAD_API_ENDPOINT`
3. Без endpoint форма покажет безопасное сообщение-подсказку.

## Безопасность
- Валидация формы через Zod.
- Санитизация строк (`src/lib/sanitize.ts`).
- Honeypot `website`.
- Базовый rate-limit в API route.
- Персональные данные не логируются и не хранятся в localStorage.

Рекомендуемый CSP:
```txt
default-src 'self';
script-src 'self';
style-src 'self' 'unsafe-inline';
img-src 'self' data:;
font-src 'self';
connect-src 'self' https://trusted-api-domain.example;
frame-ancestors 'none';
base-uri 'self';
form-action 'self';
```

## Деплой на Vercel
- Импортируйте репозиторий на Vercel
- Добавьте env-переменные
- Выполните deploy

## Перед публикацией проверьте
- Юридические страницы с юристом
- Актуальные контакты
- Реальные изображения и alt-тексты
- Работу формы и endpoint


## Open Graph изображение
- Добавьте файл `public/images/og/og-image.png` вручную перед публикацией.


## Локальная папка шрифтов (вне проекта)
Создайте и используйте отдельную папку рядом с проектом:
`~/Documents/Anny Visage Anna Derekon Academy/Font`

После ручного добавления шрифтов скопируйте их в:
`anny-visage-course/public/fonts`

Далее подключите в `src/app/globals.css` через `@font-face`.
Пока шрифты не добавлены, сайт работает на fallback-шрифтах.
