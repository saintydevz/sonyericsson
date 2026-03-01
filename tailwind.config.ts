import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                sony: {
                    green: "#00FF00",
                    orange: "#FF8C00",
                    dark: "#1A1A1A",
                },
                ramadan: {
                    gold: "#FFD700",
                    lunar: "#F0E68C",
                    deep: "#000080",
                }
            },
            animation: {
                'float': 'float 3s ease-in-out infinite',
                'glow': 'glow 2s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                glow: {
                    '0%, 100%': { opacity: '0.8', filter: 'drop-shadow(0 0 5px rgba(255, 215, 0, 0.5))' },
                    '50%': { opacity: '1', filter: 'drop-shadow(0 0 15px rgba(255, 215, 0, 0.8))' },
                }
            }
        },
    },
    plugins: [],
};
export default config;
