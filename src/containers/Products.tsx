import { Headline } from "@/components/animated/Headline";
import { Arrow } from "@/components/icons/Arrow";
import { FLAGSHIP, TOOLS } from "@/data/products";

/** Vowtro's own picture, a dial that fades in squares. Drawn here once, as one path per tone. */
const TONES = ["#6f32d2", "#8b4df0", "#b28ff5"];
const DIAL = TONES.map((_, tone) => {
	let d = "";
	for (let y = 0; y < 26; y++) {
		for (let x = 0; x < 52; x++) {
			const far = Math.hypot(x - 25.5, 26 - y) / 26;
			// A 2×2 order of squares, so that one ring dissolves into the next
			const grain = [0.02, 0.1, 0.14, 0.06][(y % 2) * 2 + (x % 2)];
			const ring = Math.floor((far + grain) * 3);
			if (ring === tone && far > 0.16) d += `M${x} ${y}h1v1h-1z`;
		}
	}
	return d;
});

function Flagship() {
	const { code, name, line, mark, look } = FLAGSHIP;
	return (
		<article
			style={look}
			className="relative isolate flex min-h-[30rem] flex-col overflow-hidden rounded-card bg-background p-[clamp(1.25rem,2.6vw,2rem)] text-foreground"
		>
			<svg
				viewBox="0 0 52 26"
				aria-hidden="true"
				shapeRendering="crispEdges"
				className="absolute right-[-12%] bottom-0 -z-10 w-[72%] opacity-60 max-sm:right-[-30%] max-sm:w-full max-sm:opacity-30"
			>
				{DIAL.map((d, i) => (
					<path key={TONES[i]} d={d} fill={TONES[i]} />
				))}
			</svg>
			<div className="flex items-start justify-between gap-4">
				<div className="flex items-center gap-3">
					<svg viewBox="0 0 200 200" aria-hidden="true" className="size-11 rounded-[4px] bg-card">
						<path d={mark} fill="hsl(var(--emphasis))" />
					</svg>
					<h3 className="font-display text-[1.75rem] leading-none font-extrabold tracking-[-0.06em]">
						{name}
					</h3>
				</div>
				<span className="label">{code}</span>
			</div>
			<Headline
				as="p"
				text={line}
				className="mt-[clamp(2.5rem,6vw,4.5rem)] max-w-[9em] text-[clamp(2rem,4vw,3.25rem)]"
			/>
		</article>
	);
}

export function Products() {
	return (
		<section id="products" className="page scroll-mt-8 py-[clamp(4rem,8vw,7rem)]">
			<Headline text="One workshop. *Many products.*" className="text-[clamp(2.5rem,7vw,6rem)]" />
			<p className="lead mt-5 max-w-[32em]">
				Rivetron is the company behind them. Each product has its own name, its own look and its own
				job.
			</p>
			<div
				data-reveal
				className="mt-[clamp(1.75rem,4vw,2.75rem)] grid gap-3 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]"
			>
				<Flagship />
				<ul className="frame grid">
					{TOOLS.map((tool) => (
						<li key={tool.name} className="grid">
							<a
								href={tool.href}
								target="_blank"
								rel="noopener noreferrer"
								className="group sparks grid transition-colors duration-300 hover:bg-card focus-visible:bg-card grid-cols-[minmax(0,1fr)_auto] content-center items-center gap-x-6 gap-y-2 bg-background p-[clamp(1.25rem,2.6vw,2rem)] -outline-offset-4"
							>
								<span className="label col-span-2">
									{tool.code} · {tool.line}
								</span>
								<h3 className="font-display text-[1.75rem] leading-none font-extrabold tracking-[-0.06em]">
									{tool.name}
								</h3>
								<span className="circle follow row-span-2">
									<Arrow />
								</span>
								<p className="text-sm leading-relaxed text-muted-foreground">{tool.text}</p>
								<p className="label col-span-2 mt-1 text-emphasis!">{tool.stage}</p>
							</a>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
