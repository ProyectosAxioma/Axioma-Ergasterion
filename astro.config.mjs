import mdx from '@astrojs/mdx';
import { defineConfig, fontProviders } from 'astro/config';
import icon from 'astro-icon';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/consts';

const isDev = process.argv.slice(2).includes('dev');

export default defineConfig({
    site: SITE_URL,
    integrations: [
        mdx(),
// Para que no se indexe el keystatic
        sitemap({
            filter: (page) => !page.includes('/keystatic'),
        }),
        icon(),
// En modo estático, React y Keystatic solo se cargan en desarrollo (astro dev) para no emitir bundle cliente sin uso.
// - Si usas componentes React en páginas estáticas (sin SSR), deja solo react() fijo y mantén keystatic() dentro de isDev.
// - Si conectas un adaptador SSR (Netlify/Vercel) para usar /keystatic en producción, deja react() y keystatic() fijos.
        ...(isDev ? [react(), keystatic()] : []),
    ],

    fonts: [
        {
            provider: fontProviders.local(),
            name: 'Atkinson',
            cssVariable: '--font-atkinson',
            fallbacks: ['sans-serif'],
            options: {
                variants: [
                    {
                        src: ['./src/assets/fonts/atkinson-regular.woff2'],
                        weight: 400,
                        style: 'normal',
                        display: 'swap',
                    },
                    {
                        src: ['./src/assets/fonts/atkinson-bold.woff2'],
                        weight: 700,
                        style: 'normal',
                        display: 'swap',
                    },
                ],
            },
        },
    ],
    vite: {
        plugins: [tailwindcss()],
    },
});