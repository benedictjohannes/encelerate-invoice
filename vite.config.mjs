import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    // keeps the variable names already used in .env
    envPrefix: 'REACT_APP_',
    server: {host: true, port: 3000},
    // firebase.json serves hosting from build/
    build: {outDir: 'build'},
    css: {
        preprocessorOptions: {
            // Bootstrap 5 still relies on Sass features that are deprecated but supported
            scss: {quietDeps: true, silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function']},
        },
    },
});
