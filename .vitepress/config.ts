import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Fake Mirrors',
  description: 'Multi-tenant reverse proxy with dynamic configuration',

  srcDir: 'src',

  head: [
    ['script', { async: '', src: 'https://www.googletagmanager.com/gtag/js?id=G-Q1L8X586HE' }],
    [
      'script',
      {},
      `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'TAG_ID');`,
    ],
  ],

  lastUpdated: true,

  sitemap: {
    hostname: 'https://fake-mirrors.ru',
  },

  locales: {
    root: {
      label: 'English',
      lang: 'en',
      themeConfig: {
        nav: [
          {
            text: 'Home',
            link: '/',
          },
          {
            text: 'Documentation',
            link: '/docs/getting-started',
            activeMatch: '/docs/',
          },
          {
            text: 'Team',
            link: '/team',
          },
        ],

        sidebar: {
          '/docs/': [
            {
              text: 'Documentation',
              items: [
                {
                  text: 'Getting started',
                  link: '/docs/getting-started',
                },
                {
                  text: 'Demo project',
                  link: '/docs/demo-project',
                },
                /*
                {
                  text: 'Applications',
                  items: [
                    {
                      text: 'Console',
                      link: '/docs/use-console-app',
                    },
                  ],
                },
                */
              ],
            },
          ],
        },
      },
    },

    ru: {
      label: 'Русский',
      lang: 'ru',
      themeConfig: {
        nav: [
          {
            text: 'Главная',
            link: '/ru/',
          },
          {
            text: 'Документация',
            link: '/ru/docs/getting-started',
            activeMatch: '/ru/docs/',
          },
          {
            text: 'Команда',
            link: '/ru/team',
          },
        ],

        sidebar: {
          '/ru/docs/': [
            {
              text: 'Документация',
              items: [
                {
                  text: 'Начало работы',
                  link: '/ru/docs/getting-started',
                },
                {
                  text: 'Демо проект',
                  link: '/ru/docs/demo-project',
                },
                /*
                {
                  text: 'Приложения',
                  items: [
                    {
                      text: 'Консоль',
                      link: '/docs/use-console-app',
                    },
                  ],
                },
                */
              ],
            },
          ],
        },
      },
    },
  },

  themeConfig: {
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/bitnoize/famir',
      },
      {
        icon: 'typescript',
        link: 'https://docs.fake-mirrors.ru',
      },
      {
        icon: 'npm',
        link: 'https://www.npmjs.com/org/famir',
      },
    ],

    footer: {},
  },
})
