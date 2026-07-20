export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        beige: '#EDE4D3',
        offwhite: '#FBF9F5',
        brown: {
          DEFAULT: '#7A5C42',
          hover: '#634A34',
          soft: '#8B6F52',
          line: 'rgba(122,92,66,0.14)',
        },
        ink: '#4A3B2E',
        body: '#5A4B3C',
        cream: '#EADBC6',
        'cream-dim': '#E4D3BC',
        quote: '#C9B79C',
        // aliases used by the generic architecture (schema/report references)
        primary: '#7A5C42',
        secondary: '#EDE4D3',
      },
      fontFamily: {
        serif: ['Lora', 'serif'],
        sans: ['Work Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
