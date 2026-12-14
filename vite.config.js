import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes the built site in /dist work from any folder (e.g. VS Code Live Server).
export default defineConfig({ base: './', plugins: [react()] });
