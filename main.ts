import App from './App.uvue'
// #ifdef WEB
import '@/uni_modules/rice-ui/libs/style/index.css'
import '@/styles/theme.scss'
// #endif
import { createSSRApp } from 'vue'
import { setTheme } from '@/uni_modules/rice-ui'
export function createApp() {
    setTheme('light')
    const app = createSSRApp(App)
    return {
        app,
    }
}
