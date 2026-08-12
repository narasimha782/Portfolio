/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],

  theme: {
    fontFamily: {
      display: ['"Space Grotesk"', 'sans-serif'],
      body: ['"Inter"', 'sans-serif'],
      mono: ['"JetBrains Mono"', 'monospace'],
    },

    extend: {
      colors: {
        bg: {
          DEFAULT: '#66CCFF',
          paper: '#57C4FC'
        },
        surface: {
          DEFAULT: '#FFFFFF',
          hover: '#F0FAFF'
        },
        border: {
          DEFAULT: '#3DAEEB'
        },
        accent: {
          DEFAULT: '#0066FF',
          soft: '#FFFFFF',
          dim: 'rgba(255,255,255,0.18)'
        },
        ink: {
          DEFAULT: '#03192E',
          secondary: '#0B3A5C',
          muted: '#2E6690'
        },
      },

      boxShadow: {
        glow: '0 0 50px rgba(0,102,255,0.45)',
        card: '0 8px 24px rgba(3,25,46,0.14)',
        'card-hover': '0 20px 40px rgba(3,25,46,0.20)',
      },

      backgroundImage: {
        'radial-fade':
          'radial-gradient(55% 45% at 82% 15%, rgba(255,255,255,0.25), transparent), radial-gradient(45% 35% at 5% 95%, rgba(0,102,255,0.18), transparent)',
      },
    },
  },

  plugins: [],
};