# 🌸 Флора — шаблон сайта цветочного бутика

React + Vite + TypeScript + Tailwind CSS + Framer Motion + React Three Fiber.

## Возможности
- 3D-букет в Hero (реагирует на курсор/свайп), падающие лепестки, лёгкий режим для слабых устройств и fallback без WebGL
- Каталог с фильтрами по категориям и быстрым просмотром состава
- Корзина-drawer, оформление заказа: доставка/самовывоз, дата и интервал, инкогнито, открытка
- Отправка заказа в Telegram; без настроенного токена показывается превью заказа
- Плавающий виджет Telegram / MAX / WhatsApp (ссылки — в `src/config/siteConfig.ts`)
- Админ-панель `#/admin` (товары хранятся в `localStorage`, место для Supabase/REST отмечено в `src/services/productService.ts`)

## Запуск
```bash
npm install
npm run dev
```

## Настройка `.env`
Скопируйте `.env.example` в `.env` и заполните:
```
VITE_TELEGRAM_BOT_TOKEN=токен_от_@BotFather
VITE_TELEGRAM_CHAT_ID=id_чата
VITE_ADMIN_PASSWORD=свой_пароль
```
`.env` добавлен в `.gitignore` и не попадёт в репозиторий.

> ⚠️ **Безопасность.** Переменные `VITE_*` попадают в клиентский JS, поэтому токен бота можно достать из собранного сайта. Для боевого проекта вынесите отправку в серверную функцию (Vercel/Netlify Functions) и храните токен без префикса `VITE_`. Пароль админки на клиенте — только защита от случайного входа.

## Деплой
**Vercel / Netlify:** импортируйте репозиторий, команда сборки `npm run build`, папка `dist`. Переменные добавьте в *Settings → Environment Variables*.
**GitHub Pages:** `npm run build`, опубликуйте `dist` (роутер hash-based, `base: './'` уже настроен). Переменные на Pages задаются при сборке (GitHub Actions → Secrets).
