import type { CSSProperties } from "react";

/* What Rivetron makes. Each product keeps its own look, and this site only gives it a place. */

export type Product = {
	code: string;
	name: string;
	line: string;
	text: string;
	stage: string;
	href: string;
	/** The mark on its own, in a 200×200 box */
	mark: string;
	/** Re-tones the card, as "H S% L%" tokens */
	look: CSSProperties;
};

export const VOWTRO = {
	code: "VTO-02",
	name: "Vowtro",
	line: "Privacy that runs itself. *With proof.*",
	text: "Finds personal data, runs consent and deletion requests, and checks that deleted data stays gone. It runs on your own server.",
	stage: "Now live · AGPL-3.0",
	href: "https://vowtro.rivetron.dev",
	mark: "M28 92H38A46 46 0 0 1 84 138V174H74A46 46 0 0 1 28 128ZM94 174V104A78 78 0 0 1 172 26V96A78 78 0 0 1 94 174Z",
	look: {
		"--background": "262 46% 13%",
		"--foreground": "38 30% 93%",
		"--card": "262 40% 18%",
		"--muted-foreground": "36 12% 70%",
		"--border": "262 30% 28%",
		"--ring": "38 30% 93%",
		"--emphasis": "262 85% 76%",
		"--ember": "262 85% 76%",
		"--on-ember": "262 46% 13%",
	} as CSSProperties,
} satisfies Product;

export const PROVOLD = {
	code: "PVD-03",
	name: "Provold",
	line: "Don’t say fixed. *Prove it holds.*",
	text: "Checks the websites, APIs and internal machines you own, shows how it knows, and proves the fix. It runs on your own server.",
	stage: "Now live · AGPL-3.0",
	href: "https://provold.rivetron.dev",
	mark: "M82 26V130A44 44 0 0 1 38 174V70A44 44 0 0 1 82 26ZM92 26H110A52 52 0 0 1 162 78H144A52 52 0 0 1 92 26ZM140 88H162A48 48 0 0 1 114 136H92A48 48 0 0 1 140 88Z",
	look: {
		"--background": "97 38% 9.4%",
		"--foreground": "67 31% 94%",
		"--card": "97 32% 13.5%",
		"--muted-foreground": "78 12% 72%",
		"--border": "95 22% 24%",
		"--ring": "67 31% 94%",
		"--emphasis": "74 87% 58%",
		"--ember": "74 87% 58%",
		"--on-ember": "97 38% 9.4%",
	} as CSSProperties,
} satisfies Product;

export const TOOLS = [
	{
		code: "Security",
		name: "Cortex",
		line: "Subdomain search",
		text: "Finds the subdomains of a domain, with many techniques at once.",
		stage: "Open source · v1.0.1",
		href: "https://github.com/rivetron/cortex",
	},
	{
		code: "Terminal",
		name: "Slate",
		line: "Slides",
		text: "Tells a story from the terminal, one slide at a time.",
		stage: "Open source · v1.0.1",
		href: "https://github.com/rivetron/slate",
	},
	{
		code: "Service",
		name: "Tether",
		line: "Short links",
		text: "Turns long addresses into short ones that are easy to remember.",
		stage: "Open source · v1.0.1",
		href: "https://github.com/rivetron/tether",
	},
];
