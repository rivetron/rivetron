import { AskAi } from "@/components/AskAi";
import { Headline } from "@/components/animated/Headline";
import { PixelEdge } from "@/components/animated/PixelEdge";
import { Arrow } from "@/components/icons/Arrow";
import { Year } from "@/components/Year";
import { Brand } from "@/containers/Brand";
import { DATA } from "@/data/data";

const LINKS = [
	{
		title: "Site",
		links: [
			{ href: "/#products", label: "Products" },
			{ href: "/#projects", label: "What we build" },
			{ href: "/#contribute", label: "Contribute" },
		],
	},
	{
		title: "Elsewhere",
		links: [
			{ href: DATA.repositories, label: "Repositories" },
			{ href: `mailto:${DATA.email}`, label: DATA.email },
			{ href: "/llms.txt", label: "Hey AI, learn about us" },
		],
	},
];

// The closing band: inverted ground, one big line, the next step, a second opinion, then the brand
export function Footer() {
	return (
		<>
			<PixelEdge />
			<footer className="inv bg-background text-foreground">
				<div className="page pt-[clamp(4rem,10vw,8rem)]">
					<Headline
						text="Every great project starts with *a single layer.*"
						className="text-[clamp(2.75rem,8.5vw,7.5rem)]"
					/>

					<div className="mt-[clamp(2rem,5vw,4rem)] grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
						<div data-reveal>
							<p className="max-w-[48ch] text-muted-foreground">
								No gatekeeping, no barriers — just meaningful open-source contributions.
							</p>
							<a href={DATA.github} target="_blank" rel="noopener noreferrer" className="pill mt-7">
								View on GitHub
								<span className="disc">
									<Arrow />
								</span>
							</a>
						</div>
						<a href="#top" aria-label="Back to top" className="circle lg" data-reveal>
							<Arrow direction="up" />
						</a>
					</div>

					<div className="mt-[clamp(2.5rem,5vw,4rem)] grid gap-x-16 gap-y-12 border-t border-border py-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
						<div>
							<h2 className="font-display text-xl font-extrabold tracking-[-0.03em]">
								Ask an AI for a second opinion
							</h2>
							<AskAi className="mt-2" />
						</div>
						<nav aria-label="Footer" className="grid grid-cols-2 gap-8">
							{LINKS.map((column) => (
								<div key={column.title}>
									<h2 className="label">{column.title}</h2>
									<ul className="mt-3">
										{column.links.map((link) => (
											<li key={link.href}>
												<a
													href={link.href}
													className="inline-block py-1.5 text-[0.9375rem] text-muted-foreground transition-colors duration-300 hover:text-foreground"
												>
													{link.label}
												</a>
											</li>
										))}
									</ul>
								</div>
							))}
						</nav>
					</div>

					<div className="flex flex-wrap items-center justify-between gap-6 border-t border-border py-8">
						<Brand />
						<p className="label">
							© <Year built={new Date().getFullYear()} /> Rivetron · {DATA.subtitle}
						</p>
					</div>
				</div>
			</footer>
		</>
	);
}
