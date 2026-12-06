---
layout: home

hero:
  name: 'Fake Mirrors'
  text: Создание зеркал для современных сайтов
  image:
    light: /logo-light.svg?v=1
    dark: /logo-dark.svg?v=1
    alt: Famir logo
  tagline: >
    Fake Mirrors (Famir) — это платформа с открытым исходным кодом для управления зеркалами любых
    веб-сайтов, построенная на динамическом реверс-прокси, расширяемом через цепочку middleware.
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
  - title: Строгий TypeScript
    details: >
      Famir написан на строгом TypeScript для Node.js. Чистая архитектура разделяет доменную логику,
      приложения и инфраструктуру, а монорепозиторий организован как набор npm-пакетов.

  - title: Готовый demo-проект
    details: >
      Demo-проект Famir демонстрирует приложения, YAML-пресеты, TypeScript hooks, ассеты и
      конфигурацию инфраструктуры. Его можно использовать для экспериментов или как шаблон для
      собственного развертывания.

  - title: Campaign и tenant-модель
    details: >
      Один backend может обслуживать множество независимых campaign с разными mirror-доменами.
      Tenant позволяет добавлять TypeScript hooks для конкретных target, а YAML-пресеты задают
      динамическую конфигурацию без изменений в коде платформы.

  - title: Производительность и масштабирование
    details: >
      Redis хранит operational-данные и очередь BullMQ, а S3-совместимое хранилище используется для
      файлов. Входящий трафик распределяется edge-server по backend-инстансам, а workers
      масштабируются независимо от HTTP-обработки.
---
