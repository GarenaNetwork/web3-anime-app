import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        display: ["Cinzel", "serif"],
        body: ["Outfit", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        // Shinobi custom colors
        crimson: {
          DEFAULT: "hsl(var(--crimson))",
          glow: "hsl(var(--crimson-glow))",
          deep: "hsl(var(--crimson-deep))",
        },
        amber: {
          DEFAULT: "hsl(var(--amber))",
          glow: "hsl(var(--amber-glow))",
          warm: "hsl(var(--amber-warm))",
        },
        gold: {
          DEFAULT: "hsl(var(--gold))",
          dim: "hsl(var(--gold-dim))",
          bright: "hsl(var(--gold-bright))",
        },
        "burnt-orange": "hsl(var(--burnt-orange))",
        "sunset-rose": "hsl(var(--sunset-rose))",
        twilight: {
          DEFAULT: "hsl(var(--twilight))",
          deep: "hsl(var(--twilight-deep))",
          indigo: "hsl(var(--twilight-indigo))",
        },
        parchment: {
          DEFAULT: "hsl(var(--parchment))",
          dark: "hsl(var(--parchment-dark))",
          warm: "hsl(var(--parchment-warm))",
        },
        ink: {
          DEFAULT: "hsl(var(--ink))",
          soft: "hsl(var(--ink-soft))",
        },
        leaf: {
          red: "hsl(var(--leaf-red))",
          gold: "hsl(var(--leaf-gold))",
          orange: "hsl(var(--leaf-orange))",
        },
        chakra: {
          blue: "hsl(var(--chakra-blue))",
          purple: "hsl(var(--chakra-purple))",
          green: "hsl(var(--chakra-green))",
        },
        // Clan eye colors
        "eye-crimson": {
          DEFAULT: "hsl(var(--eye-crimson))",
          glow: "hsl(var(--eye-crimson-glow))",
          vein: "hsl(var(--eye-crimson-vein))",
        },
        "eye-spiral": {
          DEFAULT: "hsl(var(--eye-spiral))",
          glow: "hsl(var(--eye-spiral-glow))",
          core: "hsl(var(--eye-spiral-core))",
        },
        "eye-white": {
          DEFAULT: "hsl(var(--eye-white-iris))",
          shimmer: "hsl(var(--eye-white-shimmer))",
          pearl: "hsl(var(--eye-white-pearl))",
        },
        "eye-shade": {
          DEFAULT: "hsl(var(--eye-shade))",
          smoke: "hsl(var(--eye-shade-smoke))",
          core: "hsl(var(--eye-shade-core))",
        },
        "eye-tech": {
          DEFAULT: "hsl(var(--eye-tech))",
          grid: "hsl(var(--eye-tech-grid))",
          pulse: "hsl(var(--eye-tech-pulse))",
        },
        "eye-leafborne": {
          DEFAULT: "hsl(var(--eye-leafborne))",
          leaf: "hsl(var(--eye-leafborne-leaf))",
          shimmer: "hsl(var(--eye-leafborne-shimmer))",
        },
        "eye-frost": {
          DEFAULT: "hsl(var(--eye-frost))",
          crystal: "hsl(var(--eye-frost-crystal))",
          sparkle: "hsl(var(--eye-frost-sparkle))",
        },
        // Cinematic lighting
        rim: "hsl(var(--rim-light))",
        "key-light": "hsl(var(--key-light))",
        "fill-light": "hsl(var(--fill-light))",
        bloom: {
          orange: "hsl(var(--bloom-orange))",
          rose: "hsl(var(--bloom-rose))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "chakra-breath": {
          "0%, 100%": { opacity: "0.3", transform: "scale(1)" },
          "50%": { opacity: "0.6", transform: "scale(1.1)" },
        },
        "rim-shift": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        "particle-drift": {
          "0%": { transform: "translateY(0) translateX(0)", opacity: "0" },
          "10%": { opacity: "0.8" },
          "90%": { opacity: "0.8" },
          "100%": { transform: "translateY(-100px) translateX(50px)", opacity: "0" },
        },
        "eye-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px hsl(var(--eye-crimson-glow) / 0.4)" },
          "50%": { boxShadow: "0 0 40px hsl(var(--eye-crimson-glow) / 0.7)" },
        },
        "aura-flicker": {
          "0%, 100%": { opacity: "0.5", filter: "blur(8px)" },
          "50%": { opacity: "0.8", filter: "blur(12px)" },
        },
        "cel-shadow": {
          "0%, 100%": { transform: "translate(3px, 3px)" },
          "50%": { transform: "translate(4px, 4px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite",
        "spin-slow": "spin-slow 20s linear infinite",
        "chakra-breath": "chakra-breath 3s ease-in-out infinite",
        "rim-shift": "rim-shift 4s ease-in-out infinite",
        "particle-drift": "particle-drift 8s ease-in-out infinite",
        "eye-pulse": "eye-pulse 2s ease-in-out infinite",
        "aura-flicker": "aura-flicker 2.5s ease-in-out infinite",
        "cel-shadow": "cel-shadow 3s ease-in-out infinite",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "autumn-gradient": "linear-gradient(135deg, hsl(var(--crimson)) 0%, hsl(var(--amber)) 50%, hsl(var(--gold)) 100%)",
        "twilight-gradient": "linear-gradient(180deg, hsl(var(--twilight)) 0%, hsl(var(--background)) 100%)",
        "cinematic-sky": "linear-gradient(180deg, hsl(30 60% 65%) 0%, hsl(350 50% 55%) 40%, hsl(260 40% 30%) 100%)",
        "sunset-bloom": "radial-gradient(ellipse at 50% 0%, hsl(35 80% 60% / 0.4) 0%, transparent 60%)",
        "chakra-aura": "radial-gradient(circle, var(--tw-gradient-stops))",
      },
      boxShadow: {
        "cel": "4px 4px 0 hsl(var(--ink) / 0.3)",
        "cel-lg": "6px 6px 0 hsl(var(--ink) / 0.4)",
        "rim": "0 0 20px hsl(var(--rim-light) / 0.3)",
        "chakra": "0 0 40px var(--chakra-color, hsl(var(--crimson) / 0.5))",
        "ambient": "0 20px 60px hsl(var(--background) / 0.8)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;