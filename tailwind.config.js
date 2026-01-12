/**
 * Tailwind CSS 配置文件
 * 定义主题颜色、字体和其他自定义配置
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      // 自定义颜色（苹果风格配色方案）
      colors: {
        apple: {
          black: '#000000',
          dark: '#1d1d1f',
          gray: '#86868b',
          light: '#f5f5f7',
          white: '#ffffff',
          blue: '#0071e3',
        },
        primary: {
          DEFAULT: '#000000', // 黑色主色
          50: '#f5f5f7',
          100: '#e8e8ed',
          200: '#d2d2d7',
          300: '#a1a1a6',
          400: '#86868b',
          500: '#6e6e73',
          600: '#1d1d1f',
          700: '#121212',
          800: '#000000',
          900: '#000000',
        },
        secondary: {
          DEFAULT: '#0071e3', // 苹果蓝
        },
        cta: {
          DEFAULT: '#0071e3', // 苹果蓝 CTA
        },
        background: {
          DEFAULT: '#ffffff', // 纯白背景
          dark: '#000000', // 黑色背景
        },
      },

      // 自定义字体（苹果风格）
      fontFamily: {
        heading: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        body: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },

      // 响应式断点
      screens: {
        'xs': '480px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },

      // 动画和过渡
      transitionDuration: {
        '200': '200ms',
        '300': '300ms',
      },

      // 阴影扩展
      boxShadow: {
        'glow': '0 0 20px rgba(59, 130, 246, 0.5)',
      },
    },
  },
  plugins: [
    // 如果需要使用额外的插件，可以在这里添加
    // require('@tailwindcss/forms'),
    // require('@tailwindcss/typography'),
  ],
};
