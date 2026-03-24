import type { Config } from "tailwindcss"
import colors from "tailwindcss/colors"
import { mainColors, mainTransitionTimingFunction } from "./tailwind.presets"
import defaultTheme from "tailwindcss/defaultTheme"

const { fontFamily } = defaultTheme

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      // Remove breakpoints (default: 640px, 768px, 1024px, 1280px)
      center: true,
      screens: {
        sm: "100%",
        md: "100%",
        lg: "100%",
        xl: "100%",
        "2xl": "100%",
      },
    },
    extend: {
      screens: {
        "ipad-pro": { raw: "(min-width: 1024px) and (min-height: 1366px)" },
        "ipad-pro-landscape": {
          raw: "(min-width: 1366px) and (min-height: 1024px)",
        },
      },
      fontFamily: {
        sans: ["var(--font-figtree)", ...fontFamily.sans],
        serif: [...fontFamily.serif],
      },
      fontSize: {
        xs: ["var(--font-size-xs)", { lineHeight: "1rem" }],
        sm: ["var(--font-size-sm)", { lineHeight: "1.25rem" }],
        base: ["var(--font-size-base)", { lineHeight: "1.5rem" }],
        lg: ["var(--font-size-lg)", { lineHeight: "1.75rem" }],
        xl: ["var(--font-size-xl)", { lineHeight: "1.75rem" }],
        "2xl": ["var(--font-size-2xl)", { lineHeight: "2rem" }],
        "3xl": ["var(--font-size-3xl)", { lineHeight: "2.25rem" }],
        "4xl": ["var(--font-size-4xl)", { lineHeight: "2.5rem" }],
        "5xl": ["var(--font-size-5xl)", { lineHeight: "1" }],
        "6xl": ["var(--font-size-6xl)", { lineHeight: "1" }],
        "7xl": ["var(--font-size-7xl)", { lineHeight: "1" }],
        "8xl": ["var(--font-size-8xl)", { lineHeight: "1" }],
        "9xl": ["var(--font-size-9xl)", { lineHeight: "1" }],
      },
      fontWeight: {
        thin: "var(--font-weight-thin)",
        extralight: "var(--font-weight-extralight)",
        light: "var(--font-weight-light)",
        normal: "var(--font-weight-normal)",
        medium: "var(--font-weight-medium)",
        semibold: "var(--font-weight-semibold)",
        bold: "var(--font-weight-bold)",
        extrabold: "var(--font-weight-extrabold)",
        black: "var(--font-weight-black)",
      },
      backgroundImage: {},
      colors: {
        // Gray Colors
        // Choose between slate, gray, zinc, neutral, or stone and don't forget to
        // override the default zinc color on main colors as well for consistency
        gray: colors.zinc,

        ...mainColors,
      },
      borderRadius: {
        xl: `calc(var(--radius) + 4px)`,
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        elevated: "0px 14px 40px 3px rgba(0, 0, 0, 0.14)",
      },
      animation: {
        marquee: "marquee 25s linear infinite",
        marquee2: "marquee2 25s linear infinite",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        zoomInSm: "zoomInSm 1.2s cubic-bezier(0.76, 0, 0.24, 1) forwards",
        "height-in": "height-in 0.25s cubic-bezier(0.76, 0, 0.24, 1)",
        "height-out": "height-out 0.25s cubic-bezier(0.76, 0, 0.24, 1)",
        kf_loading_line:
          "kf_loading_line 2s cubic-bezier(0.645, 0.045, 0.355, 1) infinite",
        "kf_loading_line_inner--1":
          "kf_loading_line_inner--1 2s cubic-bezier(0.645, 0.045, 0.355, 1) infinite",
        "kf_loading_line_inner--2":
          "kf_loading_line_inner--2 2s cubic-bezier(0.645, 0.045, 0.355, 1) infinite",
      },
      transitionTimingFunction: {
        ...mainTransitionTimingFunction,
      },
      transitionDelay: {
        "delay-400": "transition-delay: 400ms;",
        "delay-600": "transition-delay: 600ms;",
        "delay-800": "transition-delay: 800ms;",
        "delay-900": "transition-delay: 900ms;",
        "delay-1000": "transition-delay: 1000ms;",
        "delay-1100": "transition-delay: 1100ms;",
        "delay-1200": "transition-delay: 1200ms;",
        "delay-1300": "transition-delay: 1300ms;",
      },
      keyframes: {
        marquee: {
          "0%": {
            transform: "translateX(0%)",
          },
          "100%": {
            transform: "translateX(-100%)",
          },
        },
        marquee2: {
          "0%": {
            transform: "translateX(100%)",
          },
          "100%": {
            transform: "translateX(0%)",
          },
        },
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        zoomInSm: {
          from: {
            transform: "scale(1.2)",
          },
          to: {
            transform: "scale(1)",
          },
        },
        "height-in": {
          "0%": { height: "0", opacity: "0" },
          "100%": {
            height: "var(--radix-navigation-menu-viewport-height)",
            opacity: "1",
          },
        },
        "height-out": {
          "0%": {
            height: "var(--radix-navigation-menu-viewport-height)",
            opacity: "1",
          },
          "100%": { height: "0", opacity: "0" },
        },
        kf_loading_line: {
          "0%, 50%": { transform: "scaleY(1)" },
          "100%": { transform: "scaleY(0)" },
        },
        "kf_loading_line_inner--1": {
          "0%": { transform: "scaleY(0)" },
          "25%, 100%": { transform: "scaleY(1)" },
        },
        "kf_loading_line_inner--2": {
          "0%, 25%": { transform: "scaleY(0)" },
          "50%, 100%": { transform: "scaleY(1)" },
        },
      },
    },
  },
  plugins: [
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require("tailwindcss-animate"),
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require("@tailwindcss/typography"),
  ],
}
export default config
