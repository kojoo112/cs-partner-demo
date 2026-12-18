import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages 프로젝트 페이지는 /cs-partner-demo/ 하위 경로로 서비스된다.
// 로컬 개발(dev)에서는 루트(/)를 그대로 사용한다.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/cs-partner-demo/' : '/',
  plugins: [react()],
}))
