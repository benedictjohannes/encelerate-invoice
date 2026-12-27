import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    // keeps the variable names already used in .env
    envPrefix: 'REACT_APP_',
    // react-markdown 4 calls process.cwd(), which the browser lacks
    define: {'process.cwd': '(() => "/")'},
    server: {host: true, port: 3000},
    // firebase.json serves hosting from build/
    build: {outDir: 'build'},
    css: {
        preprocessorOptions: {
            // Bootstrap 4 relies on Sass features that are deprecated but still supported
            scss: {quietDeps: true, silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'slash-div', 'if-function']},
        },
    },
});
