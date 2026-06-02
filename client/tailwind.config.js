export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { dustySky: '#616F8A', warmSkin: '#DCD1C7', wood: '#917E71', darkWood: '#685C54' },
      fontFamily: { display: ['Inter', 'ui-sans-serif', 'system-ui'], serif: ['Cormorant Garamond', 'Georgia', 'serif'] },
      boxShadow: { luxury: '0 30px 80px rgba(104,92,84,.25)', glow: '0 0 40px rgba(97,111,138,.45)' },
      animation: { float: 'float 8s ease-in-out infinite', gradient: 'gradient 18s ease infinite', marquee: 'marquee 24s linear infinite' },
      keyframes: { float: {'0%,100%': {transform:'translateY(0)'}, '50%': {transform:'translateY(-24px)'}}, gradient: {'0%,100%': {backgroundPosition:'0% 50%'}, '50%': {backgroundPosition:'100% 50%'}}, marquee: {'0%': {transform:'translateX(0)'}, '100%': {transform:'translateX(-50%)'}} }
    }
  },
  plugins: [({ addUtilities }) => addUtilities({ '.glass': { background: 'rgba(220,209,199,.28)', border: '1px solid rgba(145,126,113,.35)', backdropFilter: 'blur(24px)' }, '.text-balance': { textWrap: 'balance' } })]
}
