/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        brandPrimary: '#3F61F8',
        brandSidebar: '#1E253A',
        brandHover: '#2A3451',
        brandBgLight: '#F0F4FF',
        brandTextDark: '#1E293B',
        brandTextGray: '#64748B'
      },
      boxShadow: {
        'glass': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
      }
    },
  },
  plugins: [],
}