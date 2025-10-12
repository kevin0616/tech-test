/** @type {import('tailwindcss').Config} */
import gridmancer from 'gridmancer';
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [gridmancer],
};
