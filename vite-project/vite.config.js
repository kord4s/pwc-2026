import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import fs from 'fs';

const API_KEY = fs.readFileSync('APIKEY.txt', 'utf-8').trim();

// https://vite.dev/config/
export default defineConfig({
  plugins: [svelte()],
  define: {
    "import.meta.env.VITE_FIREBASE_API_KEY": JSON.stringify(API_KEY)
  }
});


