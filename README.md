# Portfolio — React + TypeScript + Vite

Современное портфолио-приложение с переключением темы, двумя языками (RU/EN), фильтром и поиском по проектам.

## Стек
- React 18 + TypeScript
- Vite
- CSS (дизайн-токены через CSS-переменные)

## Возможности
- 🌙 Светлая/тёмная тема (сохраняется в localStorage)
- 🌍 RU/EN переключение языка
- 🔍 Поиск и фильтр проектов по технологиям
- 📱 Полная адаптивность
- ✨ Анимации (typewriter-эффект, hover, transitions)

## Запуск локально

```bash
npm install
npm run dev
```

Откроется на http://localhost:5173

## Сборка

```bash
npm run build
```

## Деплой на GitHub Pages

```bash
npm install gh-pages --save-dev
npm run deploy
```

Не забудьте поменять `base` в `vite.config.ts` на имя вашего репозитория.

## Структура

```
src/
├── components/   — UI-блоки (Header, Hero, Skills, Projects, Contacts, Footer)
├── context/      — глобальное состояние (тема, язык)
├── data/         — контент проектов и навыков
├── hooks/        — кастомные хуки
├── i18n/         — словарь переводов
└── styles/       — глобальные стили и дизайн-токены
```
