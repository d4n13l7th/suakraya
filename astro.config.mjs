import { defineConfig } from 'astro/config';

// Ganti `site` dengan alamat asli setelah hosting dari akun gampong siap.
export default defineConfig({
  site: 'https://suakraya.pages.dev',
  output: 'static',
  compressHTML: true,
});
