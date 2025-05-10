/* eslint-disable unicorn/prefer-module */
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class', 'class'],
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
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        brand:'#95E792',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          1: 'hsl(var(--chart-1))',
          2: 'hsl(var(--chart-2))',
          3: 'hsl(var(--chart-3))',
          4: 'hsl(var(--chart-4))',
          5: 'hsl(var(--chart-5))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
    fontFamily: {
      sans: ['Roboto', 'Helvetica', 'Arial', 'sans-serif'], // Set Roboto as the main font
      secondary: ['Quicksand', 'sans-serif'], // Optional secondary font
    },
  },
  plugins: [
    'flowbite/plugin',
    require('tailwindcss-animate'),
  ],
  compilerOptions: {
    paths: {
      // Other paths can go here
      '@/*': ['./inertia/lib/*'],
    },
  },
};
