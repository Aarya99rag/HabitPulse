module.exports = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: "#667eea",
                    500: "#667eea",
                    600: "#5a67d8",
                    700: "#4c51bf",
                },
                secondary: {
                    DEFAULT: "#764ba2",
                    500: "#764ba2",
                    600: "#6b4497",
                    700: "#5f3d8c",
                },
            },
            backgroundImage: {
                "gradient-primary":
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                "gradient-secondary":
                    "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                "gradient-success":
                    "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                "gradient-card":
                    "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)",
            },
            animation: {
                "slide-in": "slideIn 0.3s ease-out",
                "fade-in": "fadeIn 0.3s ease-out",
                "scale-up": "scaleUp 0.2s ease-out",
            },
            keyframes: {
                slideIn: {
                    "0%": { transform: "translateX(100%)", opacity: "0" },
                    "100%": { transform: "translateX(0)", opacity: "1" },
                },
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                scaleUp: {
                    "0%": { transform: "scale(0.95)", opacity: "0" },
                    "100%": { transform: "scale(1)", opacity: "1" },
                },
            },
        },
    },
    plugins: [],
};
