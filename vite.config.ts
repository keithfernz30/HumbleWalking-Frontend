<<<<<<< HEAD
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
=======
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
>>>>>>> 0bfb76191389abc14fd1e22219611f4c859c48b8

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
<<<<<<< HEAD
      'hls.js': path.resolve(__dirname, 'node_modules/hls.js/dist/hls.js'),
=======
      "@": path.resolve(__dirname, "./src"),
>>>>>>> 0bfb76191389abc14fd1e22219611f4c859c48b8
    },
  },
});
