import { defineConfig } from 'vite';
import { phoneRelay } from './vite/phoneRelay.ts';

// The relay opens a port to your Wi-Fi while the dev server runs. Tests do not need it.
export default defineConfig({ plugins: process.env.VITEST ? [] : [phoneRelay()] });
