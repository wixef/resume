# Сайт-резюме Олега Милютина · Applied AI

[Открыть сайт](https://wixef.github.io/resume/) · Профессиональная витрина AI-кейсов, автоматизации и коммерческих работ. React + Vite; фильтры по категориям, поиск, подробные карточки с проверяемыми результатами и скриншотами.

## Запуск

```bash
cd oleg-resume
node -v  # желательно 18+ (или 20+)
npm i
npm run dev
```

## Статический билд

```bash
npm run build
```

Открой `oleg-resume/dist/index.html` или загрузи содержимое `dist` на статический хостинг.

## GitHub Pages

В проект уже добавлен workflow для публикации в ветку `gh-pages`: `.github/workflows/deploy-gh-pages.yml`.

Что сделать:

1. Создать репозиторий на GitHub
2. Залить туда проект
3. Запушить в ветку `main`
4. Дождаться, пока GitHub Actions создаст ветку `gh-pages`
5. В GitHub открыть `Settings → Pages`
6. В `Build and deployment` выбрать:
   - `Source` → `Deploy from a branch`
   - branch → `gh-pages`
   - folder → `/(root)`

После этого сайт будет публиковаться автоматически после каждого пуша в `main`.

Важно:

- связь через прямые ссылки Telegram и email, без отправки данных через форму
- прежний серверный endpoint `/api/contact` доступен при локальном запуске, сайт его не использует

## Что менять под себя

- Контакты и ссылки: `oleg-resume/src/config.ts`
- Портфолио (карточки/категории/ссылки/скрины): `oleg-resume/src/data/portfolio.ts`
- Иконки/технологии: `oleg-resume/src/data/tech.ts`
