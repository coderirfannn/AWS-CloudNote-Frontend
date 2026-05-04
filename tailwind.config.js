/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./src/**/*.{js,jsx,ts,tsx}"],
	theme: {
		extend: {
			colors: {
				page: "#07111f",
				panel: "#0d1b2a",
				panelSoft: "#10243a",
				line: "rgba(148, 163, 184, 0.16)",
				text: "#e5eefb",
				muted: "#8ea0b8",
				accent: "#35c2ff",
				accentStrong: "#0ea5e9",
				success: "#34d399",
				warning: "#f59e0b",
				danger: "#f87171",
			},
			fontFamily: {
				sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
			},
			height: {
				"screen-minus-navbar": "calc(100vh - 64px)",
			},
		},
	},
	plugins: [],
};
