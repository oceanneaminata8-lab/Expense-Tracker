/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        "primary": {
          DEFAULT: "#2563eb",
          dark: "#1e40af",
          container: "#eff6ff",
        },
        "secondary": {
          DEFAULT: "#059669",
          dark: "#047857",
          container: "#ecfdf5",
        },
        "surface": {
          DEFAULT: "#ffffff",
          alt: "#f9fafb",
          muted: "#f3f4f6",
          "container-lowest": "#ffffff",
          "container-low": "#f9fafb",
          "container-high": "#e5e7eb",
        },
        "on-surface": {
          DEFAULT: "#111827",
          muted: "#4b5563",
          variant: "#6b7280",
        },
        "on-primary": {
          DEFAULT: "#ffffff",
          container: "#1e3a8a",
        },
        "border": "#e5e7eb",
        "outline": "#9ca3af",
        "outline-variant": "#f3f4f6",
      },
      spacing: {
        "xs": "4px",
        "sm": "8px",
        "md": "16px",
        "lg": "24px",
        "xl": "48px",
      },
      borderRadius: {
        'none': '0',
        'sm': '4px',
        DEFAULT: '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'full': '9999px',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      }
    },
  },
  plugins: [require('@tailwindcss/forms')],
}
