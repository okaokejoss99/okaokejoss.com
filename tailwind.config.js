/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#E25B27', // Oranye / Merah Oranye - Highlight/CTA
        secondary: '#fff203', // Kuning Cerah - Secondary accent (also main background)
        accent: '#E25B27', // Oranye / Merah Oranye - Strong emphasis
        background: '#FFFFFF', // Kuning Cerah - Dominant main background
        surface: '#FFFFFF', // Putih - Neutral clean background, cards
        text: '#000000', // Hitam - Strong text, titles, headlines
        textSecondary: '#555555', // Darker gray for complementary text, good contrast on yellow and white
        border: '#DDDDDD', // Abu Abu Muda - Soft accent, separators
        success: '#10b981', // Green (kept existing)
        warning: '#f59e0b', // Orange (kept existing)
        error: '#ef4444', // Red (kept existing)
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Using Inter as a modern sans-serif font
      },
      borderRadius: {
        'xl': '1rem', // 16px for larger rounded corners
        '2xl': '2rem', // 32px for even larger rounded corners
        '3xl': '3rem', // 48px for very large rounded corners
      }
    },
  },
  plugins: [],
};
