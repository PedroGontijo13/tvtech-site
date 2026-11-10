import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0f",
        foreground: "#e0e0e0",
        card: "#12121a",
        muted: "#1c1c2e",
        mutedForeground: "#6b7280",
        accent: "#00ff88",
        accentSecondary: "#ff00ff",
        accentTertiary: "#00d4ff",
        border: "#2a2a3a",
        input: "#12121a",
        ring: "#00ff88",
        destructive: "#ff3366",
      },
      fontFamily: {
        heading: ["var(--font-orbitron)", "Share Tech Mono", "monospace"],
        label: ["var(--font-share-tech-mono)", "monospace"],
        mono: ["var(--font-jetbrains-mono)", "Fira Code", "Consolas", "monospace"],
      },
      boxShadow: {
        "neon-sm": "0 0 3px #00ff88, 0 0 6px rgba(0,255,136,0.19)",
        neon: "0 0 5px #00ff88, 0 0 10px rgba(0,255,136,0.25)",
        "neon-lg": "0 0 10px #00ff88, 0 0 20px rgba(0,255,136,0.38), 0 0 40px rgba(0,255,136,0.19)",
        "neon-secondary": "0 0 5px #ff00ff, 0 0 20px rgba(255,0,255,0.38)",
        "neon-tertiary": "0 0 5px #00d4ff, 0 0 20px rgba(0,212,255,0.38)",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(0,255,136,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,.06) 1px, transparent 1px)",
        "grid-pattern-cyan":
          "linear-gradient(rgba(0,212,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "32px 32px",
      },
      keyframes: {
        blink: { "0%, 49%": { opacity: "1" }, "50%, 100%": { opacity: "0" } },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        floatY: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        glitch: {
          "0%, 90%, 100%": {
            textShadow: "-2px 0 #ff00ff, 2px 0 #00d4ff, 0 0 20px rgba(0,255,136,.3)",
          },
          "92%": {
            textShadow: "3px 0 #ff00ff, -3px 0 #00d4ff, 0 0 20px rgba(0,255,136,.3)",
          },
          "94%": {
            textShadow: "-4px 1px #ff00ff, 4px -1px #00d4ff, 0 0 20px rgba(0,255,136,.3)",
          },
          "96%": {
            textShadow: "2px 0 #ff00ff, -2px 0 #00d4ff, 0 0 20px rgba(0,255,136,.3)",
          },
        },
      },
      animation: {
        blink: "blink 1s steps(1) infinite",
        glitch: "glitch 6s infinite",
        fadeUp: "fadeUp 0.7s ease-out both",
        floatY: "floatY 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
