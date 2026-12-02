import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Knowledge Graphs',
  description: 'RDF knowledge graph course: slides and the RETE lab for the hands-on',
  base: process.env.SITE_BASE ?? '/rdf-training/',
  outDir: '../../_site',
  vite: { publicDir: '../slides/public' },
  themeConfig: {
    logo: { light: '/SDSC_Logo_RGB.png', dark: '/SDSC_Logo_White.png' },
    siteTitle: false,
    // The hands-on live in the RETE lab only, so the site has no exercise pages of its own.
    // target _self: the lab is a static page next to the site, outside the VitePress router
    nav: [{ text: 'RETE lab', link: '/lab/', target: '_self' }],
    socialLinks: [{ icon: 'github', link: 'https://github.com/sdsc-ordes/rdf-training' }],
  },
})
