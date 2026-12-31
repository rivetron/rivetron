import { Headline } from "@/components/animated/Headline";
import { PixelEdge } from "@/components/animated/PixelEdge";
import { Arrow } from "@/components/icons/Arrow";
import { Pixel } from "@/components/icons/Pixel";
import { PixelLayers } from "@/components/PixelLayers";
import { Hero } from "@/containers/Hero";
import { Products } from "@/containers/Products";
import { DATA } from "@/data/data";

const ROLES = [
	{
		badge: "Open Source",
		title: "Contributors",
		desc: "Join our community of developers building impactful tools. Contribute code, documentation, or ideas to projects that enhance productivity worldwide.",
	},
	{
		badge: "Leadership",
		title: "Maintainers",
		desc: "Take ownership of projects and help guide their development. Lead initiatives, mentor contributors, and shape the future of our ecosystem.",
	},
	{
		badge: "Community",
		title: "Community Builders",
		desc: "Help grow our community by creating content, organizing events, and connecting developers. Share knowledge across our ecosystem.",
	},
	{
		badge: "Documentation",
		title: "Technical Writers",
		desc: "Craft comprehensive guides and documentation that help developers understand and use our tools. Make complex concepts accessible to everyone.",
	},
];

const FEATURES = [
	{
		icon: "code",
		title: "Open Source",
		desc: "Fully transparent, open, and community-auditable by default",
	},
	{
		icon: "hammer",
		title: "Developer Tools",
		desc: "Utilities built to eliminate friction in every workflow",
	},
	{
		icon: "people",
		title: "Community Driven",
		desc: "Every contributor shapes the direction of the project",
	},
	{
		icon: "book",
		title: "Documentation",
		desc: "Guides that make complex ideas accessible to everyone",
	},
] as const;

const STATS = [
	{ value: "9", label: "Open-source projects" },
	{ value: "∞", label: "Layers Deep" },
	{ value: "0", label: "Barriers" },
];

const HEADING = "text-[clamp(2.5rem,7vw,6rem)]";

export default function Home() {
	return (
		<>
			<Hero />
			<PixelEdge flip />

			<section aria-label="At a glance" className="page pt-[clamp(2rem,4vw,3rem)]">
				<dl data-reveal className="frame grid grid-cols-3">
					{STATS.map((stat) => (
						<div
							key={stat.label}
							className="flex flex-col-reverse justify-end gap-2 bg-background p-4 sm:p-6"
						>
							<dt className="label">{stat.label}</dt>
							<dd className="display text-[clamp(1.75rem,6vw,5rem)]">{stat.value}</dd>
						</div>
					))}
				</dl>
			</section>

			<Products />

			{/* ── Roles ── */}
			<PixelEdge />
			<div className="inv bg-background text-foreground">
				<section id="contribute" className="page py-[clamp(4rem,9vw,8rem)]">
					<Headline text="Join the *movement.*" className={HEADING} />
					<ul data-reveal className="mt-[clamp(1.75rem,4vw,2.75rem)] border-t border-border">
						{ROLES.map((role) => (
							<li key={role.title}>
								<a
									href={DATA.github}
									target="_blank"
									rel="noopener noreferrer"
									className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-[clamp(1rem,3vw,2.5rem)] gap-y-3 border-b border-border py-[clamp(1.25rem,2.6vw,2rem)] lg:grid-cols-[8rem_minmax(0,1fr)_minmax(0,1.1fr)_auto]"
								>
									<span className="label col-span-2 lg:col-span-1">{role.badge}</span>
									<h3 className="font-display text-[clamp(1.6rem,3.2vw,2.5rem)] leading-none font-extrabold tracking-[-0.06em] transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5">
										{role.title}
									</h3>
									<p className="col-span-2 row-start-3 max-w-[58ch] text-sm leading-relaxed text-muted-foreground lg:col-span-1 lg:row-start-auto">
										{role.desc}
									</p>
									<span className="circle follow">
										<Arrow />
									</span>
								</a>
							</li>
						))}
					</ul>
				</section>
			</div>
			<PixelEdge flip />

			{/* ── What we build ── */}
			<section
				id="projects"
				className="page scroll-mt-8 pt-[clamp(4rem,8vw,7rem)] pb-[clamp(4rem,9vw,8rem)]"
			>
				<Headline text="Technology with depth, *one layer at a time.*" className={HEADING} />
				<div className="mt-[clamp(1.75rem,4vw,2.75rem)] grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
					<div data-reveal className="fig flex flex-col">
						<p className="label border-b border-border px-5 py-3">rivetron.sh</p>
						<pre className="overflow-x-auto p-5 font-mono text-sm leading-7">
							<code>{"while {\n    build()\n}\ncreate(layers)\n$ "}</code>
							<span aria-hidden="true" className="caret" />
						</pre>
						<PixelLayers className="mt-auto w-full" />
					</div>
					<ul data-reveal className="frame grid sm:grid-cols-2">
						{FEATURES.map(({ icon, title, desc }) => (
							<li key={title} className="bg-background p-[clamp(1.25rem,2.6vw,2rem)]">
								<span className="grid size-14 place-items-center rounded-inner border border-border bg-card">
									<Pixel name={icon} className="size-[2.4375rem]" />
								</span>
								<h3 className="mt-4 font-display text-[1.4rem] font-extrabold tracking-[-0.04em]">
									{title}
								</h3>
								<p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{desc}</p>
							</li>
						))}
					</ul>
				</div>
				<a
					href={DATA.repositories}
					target="_blank"
					rel="noopener noreferrer"
					className="pill mt-10"
				>
					Browse repositories
					<span className="disc">
						<Arrow />
					</span>
				</a>
			</section>
		</>
	);
}
