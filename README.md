# site-cicd

[![Deploy static site](https://github.com/AmigoFPS/site-cicd/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/AmigoFPS/site-cicd/actions/workflows/deploy.yml)

Автодеплой через GitHub Actions. Сайт: https://amigofps.github.io/site-cicd/

## Как это работает

При push в `main` GitHub Actions собирает страницы из `src/pages` и общего шаблона `src/template.html`, проверяет HTML, CSS и внутренние ссылки, а затем публикует папку `public` на GitHub Pages. Если проверка не пройдена, публикация не запускается. Для pull request выполняются только сборка и проверка.

## Локальный запуск

```bash
npm ci
npm run build
npm run lint
```
