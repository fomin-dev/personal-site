# fomin.

Личный сайт-портфолио: сайты, Telegram-боты и Python-скрипты. Next.js 16, React 19, Tailwind CSS 4, next-intl (RU / UA / EN).

```bash
npm install
npm run dev
```

## Устройство

- `app/globals.css` — дизайн-токены (цвета, радиусы, отступы) и все компонентные стили. Тема, шрифт, отступы, углы и сетка переключаются атрибутами `data-*` на `<html>`; скрипт в `layout.tsx` восстанавливает их до первой отрисовки.
- `components/SectionHead.tsx`, `ShowcaseText.tsx` — общие заголовки секций и карточки портфолио.
- `messages/*.json` — все тексты на трёх языках.
- `app/[locale]/opengraph-image.tsx` — превью для соцсетей, генерируется на каждый язык. Шрифты для него лежат в `assets/fonts/` (OFL).
- `next.config.ts` — заголовки безопасности, включая Content-Security-Policy.
