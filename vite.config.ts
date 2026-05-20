import {fileURLToPath, URL} from 'node:url'

import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import csp from "vite-plugin-csp-guard";
import {definePolicy, self, strictDynamic, data, unsafeInline, blob} from "csp-toolkit";

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        vue(),
        vueDevTools(),
        csp({
            dev: {
                run: true,
            },
            policy: definePolicy({
                scriptSrc: [self, strictDynamic],
                scriptSrcElem: [],
                imgSrc: [data],
                connectSrc: [self],
                defaultSrc: [self],
                frameSrc: [self],
                workerSrc: [self, blob],
                styleSrc: [unsafeInline],
                styleSrcElem: [unsafeInline],
                fontSrc: [self],
            }),
            build: {
                sri: true
            }
        }),
    ],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
        },
    },
})
