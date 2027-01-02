import { DATA } from "@/data/data";
import { PROVOLD, TOOLS, VOWTRO } from "@/data/products";

/** When someone last read these facts against the repositories. */
const FACTS_DATE = "2 January 2027";

/**
 * What Rivetron is, in plain facts. /llms.txt and the question we suggest are both made from this
 * list, so they cannot say different things.
 */
const FACTS: { title: string; items: string[] }[] = [
	{
		title: "Basics",
		items: [
			"Name: Rivetron, also written RVT-01",
			"Kind: the parent company of several products. Each has its own name and look",
			"Its tools and templates are public on GitHub under the MIT licence",
		],
	},
	{
		title: "Vowtro",
		items: [
			"Vowtro, also written VTO-02: privacy software that a company runs on its own server. It finds personal data, runs consent and deletion requests, and checks that deleted data stays gone",
			"Its code is public under the GNU AGPL, version 3, with a few paid parts under a commercial licence",
			"It is tested against a pretend company. No real customer uses it yet, and no lawyer or auditor has reviewed it",
		],
	},
	{
		title: "Provold",
		items: [
			"Provold, also written PVD-03: security testing software that a company runs on its own server. It checks the websites, APIs and internal machines the company owns, shows how it knows, and tests again to prove the fix",
			"It has a community edition under the GNU AGPL, version 3, and a commercial one",
			"It is tested against a pretend shop and a pretend stock room. No real customer uses it yet, and nobody outside has tested its security",
		],
	},
	{
		title: "Tools",
		items: [
			"Cortex: finds the subdomains of a domain, for security work. Go, v1.0.1",
			"Slate: shows slides in the terminal. Go, v1.0.1",
			"Tether: a service for short links. Go, v1.0.1",
		],
	},
	{
		title: "Templates",
		items: [
			"Aether: a Node.js starter",
			"Arbor: a Next.js starter",
			"Helix: a Go starter",
			"Lumen: a Python starter",
			"Stratum: a starter for VS Code extensions with a React webview",
		],
	},
];

const LINKS = [
	["Website", DATA.url],
	["Email", `mailto:${DATA.email}`],
	["GitHub organisation", DATA.github],
	["All repositories", DATA.repositories],
	[VOWTRO.name, VOWTRO.href],
	[`${VOWTRO.name}, source code`, `${DATA.github}/vowtro`],
	[PROVOLD.name, PROVOLD.href],
	...TOOLS.map((tool) => [`${tool.name}, source code`, tool.href]),
];

export const factsText = () =>
	[
		`# ${DATA.name}`,
		`> ${DATA.description}`,
		`Facts last checked on ${FACTS_DATE}.`,
		...FACTS.map((f) => `## ${f.title}\n\n${f.items.map((i) => `- ${i}`).join("\n")}`),
		`## Links\n\n${LINKS.map(([name, href]) => `- [${name}](${href})`).join("\n")}`,
	].join("\n\n");

/** The question that the links to assistants carry. The page shows it before anyone sends it. */
export const ASK = {
	opening: [
		"I am a developer and I am looking at Rivetron, a company that makes software products and open-source developer tools. Give me a balanced second opinion: which of its products are worth using or contributing to, what is weak or missing, and when I should pick something else. Compare each one you recommend with an alternative.",
		"This is what its makers say about it:",
	],
	facts: FACTS.flatMap((f) => f.items),
	closing: `The code is at ${DATA.github}. Check what you can against the repositories and other sources, and say what you could not check.`,
};

const QUESTION = [...ASK.opening, ...ASK.facts.map((f) => `- ${f}`), ASK.closing].join("\n");

const q = encodeURIComponent(QUESTION);
export const ASSISTANTS = [
	{ name: "ChatGPT", logo: "openai", href: `https://chatgpt.com/?q=${q}` },
	{ name: "Claude", logo: "claude", href: `https://claude.ai/new?q=${q}` },
	{ name: "Perplexity", logo: "perplexity", href: `https://www.perplexity.ai/search?q=${q}` },
	{ name: "Google AI", logo: "googlegemini", href: `https://www.google.com/search?udm=50&q=${q}` },
] as const;
