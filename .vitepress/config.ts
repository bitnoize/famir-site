import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Fake Mirrors",
  description: "Build a mirror for any website",

  srcDir: 'src',

  locales: {
    root: {
      label: 'English',
      lang: 'en'
    },

    ru: {
      label: 'Русский',
      lang: 'ru'
    },
  },

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      //{ text: 'Examples', link: '/markdown-examples' }
    ],

    sidebar: [
      /*
      {
        text: 'Examples',
        items: [
          { text: 'Markdown Examples', link: '/markdown-examples' },
          { text: 'Runtime API Examples', link: '/api-examples' }
        ]
      }
      */
    ],

    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/bitnoize/famir'
      }
    ],

    footer: {
      message: 'Released under the Apache-2.0 License.',
      copyright: '© 2026 Fake Mirrors',
    },
  }
})
