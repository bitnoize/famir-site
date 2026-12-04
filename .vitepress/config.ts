import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Fake Mirrors",
  description: "Build a mirror for any website",

  srcDir: 'src',

  locales: {
    root: {
      label: 'English',
      lang: 'en',
      themeConfig: {
        nav: [
          {
            text: 'Home',
            link: '/'
          },
          {
            text: 'Documentation',
            link: '/docs/getting-started',
            activeMatch: '/docs/',
          },
          {
            text: 'Team',
            link: '/team',
          }
        ],

        sidebar: {
          '/docs/': [
            {
              text: 'Documentation',
              items: [
                {
                  text: 'Getting started',
                  link: '/docs/getting-started'
                },
                {
                  text: 'Demo project',
                  link: '/docs/demo-project'
                },
              ]
            },
          ],
        },
      }
    },

    ru: {
      label: 'Русский',
      lang: 'ru',
      themeConfig: {
        nav: [
          {
            text: 'Главная',
            link: '/ru/'
          },
          {
            text: 'Документация',
            link: '/ru/docs/getting-started',
            activeMatch: '/ru/docs/',
          },
          {
            text: 'Команда',
            link: '/ru/team',
          }
        ],

        sidebar: {
          '/ru/docs/': [
            {
              text: 'Документация',
              items: [
                {
                  text: 'Начало работы',
                  link: '/ru/docs/getting-started'
                },
                {
                  text: 'Demo project',
                  link: '/ru/docs/demo-project'
                },
              ]
            },
          ],
        },
      }
    },
  },

  themeConfig: {
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/bitnoize/famir'
      },
      {
        icon: 'typescript',
        link: 'https://docs.fake-mirrors.net'
      },
      {
        icon: 'npm',
        link: 'https://www.npmjs.com/org/famir'
      }
    ],

    footer: {},
  }
})
