/** Tailwind build for the Dr. Islam Amer site.
 *  Rebuild after editing index.html:  cd _build && npm install && npm run build
 *  Output: ../assets/css/site.css (upload it with index.html; this _build folder is not needed on the server).
 */
module.exports = {
  content: ['../index.html'],
  theme: {
    extend: {
      colors: {
        navy: { 800: '#0B1E36', 900: '#0A2540', 950: '#051329' },
        medical: { blue: '#1A73E8', teal: '#0D9488', light: '#F4F7FB', gold: '#D97706' }
      },
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', 'sans-serif'],
        display: ['"El Messiri"', 'serif'],
        en: ['"IBM Plex Sans Arabic"', 'sans-serif']
      }
    }
  }
};
