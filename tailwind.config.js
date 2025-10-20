/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gg: {
          ink:  "#0e0f10",
          teal: "#109d8d",   // peacock teal
          teal2:"#0b6f6f",   // deep teal
          blue: "#1f7ad1",   // peacock blue
          plum: "#5b2faa",   // purple hint in your GG letters
          gold:"#ffb84c",    // text gold start
          gold2:"#e07a00",   // text gold end
          leaf:"#12b886",    // feather green
          aura:"#ffe59a"
        },
      },
      backgroundImage: {
        "gg-peacock": "linear-gradient(135deg,#109d8d 0%,#1f7ad1 60%,#5b2faa 100%)",
        "gg-gold":    "linear-gradient(135deg,#ffcf6b 0%,#ffb84c 40%,#e07a00 100%)"
      },
      boxShadow: {
        "gg-soft": "0 12px 32px -10px rgba(16,157,141,.35)",
        "gg-gold": "0 12px 28px -10px rgba(224,122,0,.35)"
      }
    },
  },
  plugins: [],
};
