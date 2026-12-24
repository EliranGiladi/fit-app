import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
// One shared .env at the workspace root: the API reads DB/JWT secrets from it,
// the client reads VITE_* variables from it (Vite loads VITE_* only).
export default defineConfig({
  plugins: [react()],
  envDir: fileURLToPath(new URL('../..', import.meta.url)),
})
