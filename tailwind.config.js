/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#6366F1',
        'primary-dark': '#4F46E5',
        'primary-light': '#818CF8',
        'accent': '#8B5CF6',
        'bg-light': '#F0F4FF',
        'bg-card': '#FFFFFF',
        'text-primary': '#1E293B',
        'text-secondary': '#64748B',
        'border-color': '#CBD5E1',
        'button-primary': '#6366F1',
        'button-hover': '#4F46E5',
      },
    },
  },
  plugins: [],
}
