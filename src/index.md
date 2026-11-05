---
layout: home

hero:
  name: Fake Mirrors
  text: Manage mirrors for any websites
  image:
    light: /logo-light.svg?v=1
    dark: /logo-dark.svg?v=1
    alt: Famir logo
  tagline: >
    Fake Mirrors (Famir) is an open-source platform for managing mirrors
    of any websites, built on a dynamic reverse proxy that is extensible
    via a chain of middleware.
  actions:
    - theme: brand
      text: Quickstart
      link: /docs/getting-started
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
  - title: Simple stack
    details: >
      Uses Node.js (Typescript) runtime, Redis as a database, S3 object storage,
      and any edge server like Caddy or Angie.

  - title: Easy deploy
    details: >
      All necessary assets and modules are integrated during the project build process,
      ensuring straightforward deployment and maintenance.

  - title: REPL console
    details: >
      A convenient console for managing the state of mirrors and collecting statistics.
---
