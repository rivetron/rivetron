import * as k from "./iso-kit";

/** What the page needs from a machine in the hero */
export type Model = {
	width: number;
	height: number;
	label: string;
	art: string;
	start: (svg: SVGSVGElement) => {
		/** Moves on by some seconds. True on the moment that something lands. */
		step: (seconds: number) => boolean;
		readout: () => string;
	};
};

export type Look = "copper" | "ink" | "lime" | "paper" | "violet" | undefined;

export const smooth = (t: number) => t * t * (3 - 2 * t);
export const box = (x: number, y: number, w: number, d: number, r = 2): k.Plan => ({
	x,
	y,
	w,
	d,
	r,
});
export const part = (name: string, body: string) => `<g data-part="${name}">${body}</g>`;
export const parts = (svg: SVGSVGElement, name: string) => [
	...svg.querySelectorAll<SVGElement>(`[data-part="${name}"]`),
];

export const DEFS = `<defs><radialGradient id="machine-dome" cx=".36" cy=".28" r=".8"><stop offset="0" stop-color="#ffdcb4"/><stop offset=".25" stop-color="#f0a45c"/><stop offset=".6" stop-color="#ca752b"/><stop offset="1" stop-color="#7a3f13"/></radialGradient></defs>`;

/** The drawing helpers, bound to one camera */
export function tools(P: k.Projection) {
	const unit = k.axisVector(P, [1, 0, 0])[0] / Math.SQRT1_2;
	const line = (d: string, tone: k.LineTone = "lo") => k.lineSvg(d, { tone });
	const quad = (points: k.Point3[]) => k.pathOf(k.pointsAt(points, P), true);
	return {
		line,
		quad,
		solid: (paths: k.SolidPaths, tone: k.Tone = "mid", look?: Look, inner = "") =>
			k.solidSvg(paths, { tone, className: look, inner }),
		slab: (plan: k.Plan, z: number, h: number, steps = 4, bevel = 0.6) =>
			k.slabOf(plan, z, h, P, steps, bevel),
		post: (x: number, y: number, r: number, z: number, h: number, steps = 32, bevel = 0) =>
			k.cylinder(x, y, r, z, h, P, steps, bevel),
		seam: (plan: k.Plan, z: number, steps = 4, tone: k.LineTone = "faint") =>
			line(k.sideSeam(plan, z, P, steps), tone),
		dots: (points: k.Point3[], size = 1) => k.dotsSvg(k.pointsAt(points, P), { size }),
		screws: (points: k.Plane[], z: number, r = 2.4) =>
			line(points.map(([x, y]) => k.ring(x, y, r, z, P, 16)).join(""), "mid") +
			k.dotsSvg(
				points.map(([x, y]) => k.iso([x, y, z], P)),
				{ size: 1 }
			),
		text: (
			at: k.Plane,
			z: number,
			face: "left" | "right",
			words: string,
			size: number,
			tone: k.Tone = "hi"
		) => k.faceTextSvg(k.sideMatrix(at, z, P, face), words, { size, tone }),
		/** A round head seen from 30° up */
		dome: (at: k.Point3, r: number) => {
			const [x, y] = k.iso(at, P);
			const w = r * unit;
			return `<path class="dome" d="M${(x - w).toFixed(1)} ${y.toFixed(1)}a${w.toFixed(1)} ${(w / 2).toFixed(1)} 0 0 0 ${(2 * w).toFixed(1)} 0a${w.toFixed(1)} ${(w * 0.86).toFixed(1)} 0 0 0 ${(-2 * w).toFixed(1)} 0z"/>`;
		},
		/** Where a thing shows once it has come out of an opening: the opening, swept along one way */
		sweep: (id: string, opening: k.Point3[], by: k.Point3) => {
			const far = opening.map((p) => p.map((v, i) => v + by[i]) as k.Point3);
			const sides = opening.map((p, i) => {
				const next = (i + 1) % opening.length;
				return quad([p, opening[next], far[next], far[i]]);
			});
			const faces = [quad(opening), ...sides, quad(far)];
			return `<clipPath id="${id}">${faces.map((d) => `<path d="${d}"/>`).join("")}</clipPath>`;
		},
		/** A wheel on a level shaft along x, between two faces */
		wheel: (x0: number, x1: number, y: number, z: number, r: number) => {
			const face = (x: number, radius: number) => k.sideRing([x, y, z], radius, "x", P, 48);
			// The two outermost points of the rim, seen from here
			const rim = Array.from({ length: 96 }, (_, i): k.Point3 => {
				const a = (i / 96) * Math.PI * 2;
				return [0, y + r * Math.cos(a), z + r * Math.sin(a)];
			});
			const along = k.axisVector(P, [1, 0, 0]);
			const off = (p: k.Point3) => {
				const [sx, sy] = k.iso(p, P);
				return sx * along[1] - sy * along[0];
			};
			const a = rim.reduce((best, p) => (off(p) > off(best) ? p : best));
			const b = rim.reduce((best, p) => (off(p) < off(best) ? p : best));
			const at = (p: k.Point3, x: number): k.Point3 => [x, p[1], p[2]];
			const band = quad([at(a, x0), at(a, x1), at(b, x1), at(b, x0)]);
			const edges = k.segment(at(a, x0), at(a, x1), P) + k.segment(at(b, x0), at(b, x1), P);
			return (
				`<path class="rim" d="${face(x0, r)}"/><path class="rim-fill" d="${band}"/>` +
				line(edges, "hi") +
				`<path class="rim-face" d="${face(x1, r)}"/>` +
				line(face(x1, r - 4) + face(x1, 5), "mid")
			);
		},
		/** The spokes of that wheel */
		spokes: (x: number, y: number, z: number, r: number, turn: number, count = 5) =>
			Array.from({ length: count }, (_, i) => {
				const a = turn + (i / count) * Math.PI * 2;
				const at = (s: number): k.Point3 => [x, y + s * Math.cos(a), z + s * Math.sin(a)];
				return k.segment(at(5), at(r - 4), P);
			}).join(""),
		move: (el: Element, by: k.Point3) => el.setAttribute("transform", k.translateAlong(P, by)),
		/** A bench plate on four feet */
		bench: (plan: k.Plan, h: number) =>
			`<path class="iso-halo" d="${k.haloOf(plan, -h - 9, 10, P)}"/>` +
			k
				.corners(plan, 22)
				.map(
					([x, y]) =>
						k.solidSvg(k.cylinder(x, y, 10, -h - 9, 3, P, 28), { tone: "lo", className: "ink" }) +
						k.solidSvg(k.cylinder(x, y, 7, -h - 6, 6, P, 28), { tone: "mid", className: "ink" })
				)
				.join("") +
			k.solidSvg(k.slabOf(plan, -h, h, P, 8, 1.6), {
				tone: "hi",
				inner: line(k.sideSeam(plan, -4, P, 8), "faint"),
			}) +
			line(k.planOutline(k.insetPlan(plan, 5), 0, P)),
	};
}
