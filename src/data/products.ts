import type { CSSProperties } from "react";

/* What Rivetron makes. Each product keeps its own look, and this site only gives it a place. */

/** Not out yet, so its card only says that it is coming */
export const FLAGSHIP = {
	code: "VTO-02",
	name: "Vowtro",
	line: "Coming *soon.*",
	/** The mark on its own, in a 200×200 box */
	mark: "M82.8 157.9L69.9 152.6Q49.3 144.1 41 123.4L31.2 98.6L44.5 102.8Q69 110.6 76.2 135.4ZM90.5 161.1L91.5 148.3Q94.8 105.4 127.3 77.3L172.2 38.4L166.2 68.5Q156.8 115.8 119.5 146.3L102 160.7L148.2 69.3Z",
	/** Re-tones the card, as "H S% L%" tokens */
	look: {
		"--background": "262 46% 13%",
		"--foreground": "38 30% 93%",
		"--card": "262 40% 18%",
		"--muted-foreground": "36 12% 70%",
		"--border": "262 30% 28%",
		"--ring": "38 30% 93%",
		"--emphasis": "262 85% 76%",
	} as CSSProperties,
};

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
