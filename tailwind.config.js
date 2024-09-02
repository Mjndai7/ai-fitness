/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './resources/**/*.edge',
    './resources/**/*.{js,ts,jsx,tsx}',
    './inertia/**/*.{js,ts,jsx,tsx}',
    './node_modules/flowbite/**/*.js',
    './resources/js/**/*.jsx',
    './resources/js/**/*.tsx',
    './node_modules/shadcn-ui/**/*.js', // Add Shadcn components path here
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FFF6E5',
          100: '#FFEDCC',
          200: '#FFDB99',
          300: '#FFC966',
          400: '#FFB833',
          500: '#FFA500',
          600: '#CC8500',
          700: '#996300',
          800: '#664200',
          900: '#332100',
          950: '#191100',
        },
      },
    },
    fontFamily: {
      sans: ['Quicksand', 'sans-serif'],
    },
  },
  plugins: [
    'flowbite/plugin',
    // No additional plugins needed for Shadcn unless specified in its documentation
  ],
  compilerOptions: {
    paths: {
      //other paths can go here
      '@/*': ['./inertia/lib/*'],
    },
  },
}
