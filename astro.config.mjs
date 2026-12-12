// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { wgslVitePlugin } from '@vgpu/wgsl/loader-vite';

export default defineConfig({
  // GitHub Pages: o repositório precisa se chamar renanzm.github.io.
  // Se um dia usar domínio próprio (ex.: renanzm.dev), troque aqui.
  site: 'https://renanzm.github.io',
  // Páginas que mudaram de endereço (o projeto RZ Airsoft virou APEX ARMORY)
  redirects: {
    '/projetos/rz-airsoft': '/projetos/apex-armory',
  },
  // A página inicial é uma ilha React (src/landing); o resto do site continua em Astro
  integrations: [react()],
  vite: {
    // wgslVitePlugin: prepara os shaders .wgsl do vgpu no build (cartão holográfico dos projetos)
    plugins: [tailwindcss(), wgslVitePlugin()],
  },
});
