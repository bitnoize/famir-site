import eleventyNavigationPlugin from '@11ty/eleventy-navigation'
import { EleventyHtmlBasePlugin } from '@11ty/eleventy'

export default (eleventyConfig) => {
  eleventyConfig.addPlugin(EleventyHtmlBasePlugin)
  eleventyConfig.addPlugin(eleventyNavigationPlugin)

  eleventyConfig.addPassthroughCopy({
    'node_modules/@anyblades/blades/css/blades.min.css': 'styles/blades.css'
  })

  eleventyConfig.addPassthroughCopy('src/styles')
  eleventyConfig.addPassthroughCopy('src/images')
  eleventyConfig.addPassthroughCopy('src/favicon.ico')
  eleventyConfig.addPassthroughCopy('src/robots.txt')

  eleventyConfig.addWatchTarget('src/styles/')

  eleventyConfig.addShortcode('year', () => new Date().getFullYear())

  eleventyConfig.addFilter('isActiveUrl', (currentUrl, itemUrl) => {
    if (!currentUrl || !itemUrl) return false
    if (itemUrl === '/') return currentUrl === '/'
    return currentUrl === itemUrl || currentUrl.startsWith(itemUrl)
  })

  eleventyConfig.addFilter("dateToRfc3339", (date) => {
    return date ? new Date(date).toISOString() : new Date().toISOString()
  })
}

export const config = {
  htmlTemplateEngine: 'njk',
  dir: {
    input: 'src',
    output: 'dist',
    includes: '_includes',
    layouts: '_layouts',
    data: '_data',
  },
}
