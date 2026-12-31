import type { CSSProperties } from "react";

const WIDTH = 72;
const HEIGHT = 26;
const TONES = [
	"color-mix(in srgb, hsl(var(--ember)) 45%, hsl(var(--background)))",
	"hsl(var(--ember))",
	"color-mix(in srgb, hsl(var(--ember)) 45%, hsl(var(--foreground)))",
	"hsl(var(--foreground))",
];

/** The hero's ground as a still: one path per layer, each with a grainy top */
const LAYERS = TONES.map((_, layer) => {
	let d = "";
	for (let x = 0; x < WIDTH; x++) {
		const top = Math.round(
			2 + layer * 5.5 + Math.sin(x * 0.11 + layer * 0.5) * 2 + Math.sin(x * 0.27 + layer) * 0.8
		);
		d += `M${x} ${top}h1V${HEIGHT}h-1z`;
		if ((x + top) % 2 === 0) d += `M${x} ${top - 1}h1v1h-1z`;
	}
	return d;
});

export function PixelLayers({ className = "" }: { className?: string }) {
	return (
		<svg
			viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
			shapeRendering="crispEdges"
			aria-hidden="true"
			className={`stack ${className}`}
		>
			{LAYERS.map((d, i) => (
				// The deepest layer comes first
				<path
					key={TONES[i]}
					d={d}
					style={{ fill: TONES[i], "--i": LAYERS.length - 1 - i } as CSSProperties}
				/>
			))}
		</svg>
	);
}
