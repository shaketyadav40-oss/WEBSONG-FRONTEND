import forms from '@tailwindcss/forms';

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#06b6d4',
          neon: '#2db2ff',
          purple: '#9b5cff',
        },
        surface: '#050816',
        panel: '#08101f',
        soft: '#8b93a8',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 20px 60px rgba(45, 154, 255, 0.18)',
        neon: '0 6px 30px rgba(43, 120, 255, 0.18), 0 0 40px rgba(155, 92, 255, 0.06) inset',
      },
      backgroundImage: {
        'radial-glow': 'radial-gradient(600px 400px at 10% 10%, rgba(45,154,255,0.12), transparent 12%), radial-gradient(500px 300px at 90% 80%, rgba(155,92,255,0.08), transparent 14%)',
      },
    },
  },
  plugins: [forms],
};
