/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        monokai: {
          bg: '#272822',
          fg: '#f8f8f2',
          comment: '#75715e',
          red: '#f92672',
          orange: '#fd971f',
          yellow: '#e6db74',
          green: '#a6e22e',
          blue: '#66d9ef',
          purple: '#ae81ff',
        },
        dracula: {
          bg: '#282a36',
          fg: '#f8f8f2',
          comment: '#6272a4',
          cyan: '#8be9fd',
          green: '#50fa7b',
          orange: '#ffb86c',
          pink: '#ff79c6',
          purple: '#bd93f9',
          red: '#ff5555',
          yellow: '#f1fa8c',
        },
        nord: {
          bg: '#2e3440',
          fg: '#d8dee9',
          comment: '#616e88',
          blue: '#5e81ac',
          cyan: '#88c0d0',
          green: '#a3be8c',
          orange: '#d08770',
          purple: '#b48ead',
          red: '#bf616a',
          yellow: '#ebcb8b',
        },
      },
    },
  },
  plugins: [],
}


