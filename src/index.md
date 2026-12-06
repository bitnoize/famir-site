---
layout: home

hero:
  name: Fake Mirrors
  text: Build mirrors for modern websites
  image:
    light: /logo-light.svg?v=1
    dark: /logo-dark.svg?v=1
    alt: Famir logo
  tagline: >
    Famir (Fake Mirrors) is an open-source platform for creating a multi-tenant reverse proxy
    servers with dynamic configuration.
  actions:
    - theme: brand
      text: Quickstart
      link: /docs/getting-started
    - theme: alt
      text: GitHub
      link: https://github.com/bitnoize/famir
    - theme: alt
      text: TypeDoc
      link: https://docs.fake-mirrors.ru
    - theme: alt
      text: NPM
      link: https://www.npmjs.com/org/famir

features:
  - title: Strict TypeScript
    details: >
      Famir is built with strict TypeScript for Node.js. Clean architecture separates domain logic,
      applications, and infrastructure, while the monorepo is organized into npm packages.

  - title: Ready demo project
    details: >
      The Famir demo project demonstrates applications, YAML presets, TypeScript hooks, assets, and
      infrastructure setup. It can be used for experimentation or as a template for your own
      deployment.

  - title: Campaign and tenant model
    details: >
      One backend can serve many independent campaigns with separate mirror domains. Tenants provide
      TypeScript hooks for specific targets, while YAML presets enable dynamic configuration without
      changing platform code.

  - title: Performance and scaling
    details: >
      Redis stores operational data and BullMQ queues, while S3-compatible storage handles files. An
      edge server distributes traffic across backend instances, and workers scale independently from
      HTTP processing.
---
