---
layout: home

hero:
  name: "Fake Mirrors"
  text: Управление зеркалами для любых сайтов
  image:
    light: /logo-light.svg?v=1
    dark: /logo-dark.svg?v=1
    alt: Famir logo
  tagline: >
    Fake Mirrors (Famir) — это платформа с открытым исходным кодом для управления
    зеркалами любых веб-сайтов, построенная на динамическом реверс-прокси, расширяемом
    через цепочку middleware.
  actions:
    - theme: brand
      text: Быстрый старт
      link: /ru/docs/getting-started
    - theme: alt
      text: GitHub
      link: https://github.com/bitnoize/famir
    - theme: alt
      text: TypeDoc
      link: https://docs.fake-mirrors.net
    - theme: alt
      text: NPM
      link: https://www.npmjs.com/org/famir

features:
  - title: Простой стек
    details: >
      Использует среду выполнения Node.js (TypeScript), Redis в качестве базы данных,
      объектное хранилище S3, а также любой edge server, например Caddy или Angie.

  - title: Легкий деплой
    details: >
      Все необходимые ресурсы и модули интегрируются в процессе сборки проекта,
      что обеспечивает простоту развертывания и сопровождения.

  - title: REPL консоль
    details: >
      Удобная консоль для управления состоянием зеркал и сбора статистики.
---
