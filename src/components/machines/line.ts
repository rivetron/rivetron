import { LOGO_MARK } from "@/components/icons/logoMark";
import { PROOFLOAD, VOWTRO } from "@/data/products";
import { box, DEFS, type Look, type Model, part, parts, smooth, tools } from "./draw";
import * as k from "./iso-kit";

/* A belt under a power hammer. Plain plates come out of one housing, get one blow, and leave as
   finished products. */
const WIDTH = 600;
const HEIGHT = 600;
const BENCH = box(-160, -92, 320, 150, 12);
const BELT = 34;
const PITCH = 58;
const SIZE = 44;
const IN = -102;
const OUT = 92;
const RAM_UP = 104;
// One plate for each name
const MARKS = {
	violet: { path: VOWTRO.mark, size: 28 },
	lime: { path: PROOFLOAD.mark, size: 26 },
	copper: { path: LOGO_MARK, size: 24 },
} satisfies Partial<Record<NonNullable<Look>, { path: string; size: number }>>;
// In the order they leave. The third is struck first, so it goes Rivetron, Vowtro, Proofload
const ITEMS = ["violet", "lime", "copper", "violet", "lime", "copper"] as const;

const P = k.fitProjection(
	[...k.boxCorners(BENCH, -23, 0), ...k.boxCorners(box(-32, -84, 64, 36), 0, 214)],
	WIDTH,
	HEIGHT,
	{ pad: 10 }
);
const t = tools(P);

function hammer() {
	const column = box(-32, -86, 64, 38, 4);
	return [
		t.solid(t.slab(box(-40, -90, 80, 46, 4), 0, 8, 4, 0.8), "mid", "ink"),
		t.solid(t.slab(column, 8, 190, 4, 1), "hi", undefined, t.seam(column, 20) + t.seam(column, 60)),
		t.wheel(32, 41, -67, 112, 31),
		`<path data-part="spokes" class="iso-line" data-tone="hi" d=""/>`,
	].join("");
}

function arm() {
	const guide = box(-23, -23, 46, 46, 4);
	const beam = box(-32, -48, 64, 76, 5);
	return [
		t.solid(
			t.slab(guide, 128, 26, 4, 0.8),
			"hi",
			"copper",
			t.seam(guide, 134, 4, "mid") + t.seam(guide, 148, 4, "mid")
		),
		t.solid(t.slab(beam, 154, 44, 4, 1.2), "hi", undefined, t.seam(beam, 160) + t.seam(beam, 192)),
		t.text([-24, 28], 172, "left", "RVT-01", 10),
		t.dots(
			[-24, -8, 8, 24].flatMap((x): k.Point3[] => [
				[x, 28, 188],
				[x, 28, 164],
			]),
			1.6
		),
		t.screws(k.corners(beam, 8), 198, 2.8),
		t.solid(t.post(0, -8, 17, 198, 4, 40), "mid", "ink"),
		t.solid(
			t.post(0, -8, 13, 202, 12, 40, 1),
			"hi",
			"copper",
			t.line(k.sideArc(0, -8, 13, 207, P, 32), "mid")
		),
	].join("");
}

function belt() {
	const frame = box(-152, -33, 304, 66, 3);
	const out: string[] = [];
	for (const x of [-120, -50, 50, 120]) {
		for (const y of [-26, 20]) out.push(t.solid(t.slab(box(x - 5, y, 10, 8), 0, 20), "mid", "ink"));
	}
	out.push(
		t.solid(t.slab(frame, 18, BELT - 18, 3, 0.8), "hi"),
		t.solid(t.slab(box(-150, -27, 300, 54, 1), BELT, 0.6, 2, 0), "mid", "ink"),
		`<g class="ink"><path data-part="slats" class="iso-line" d=""/></g>`
	);
	const rollers: string[] = [];
	for (let x = -78; x <= 78; x += 26) rollers.push(k.sideRing([x, 33, 26], 4.6, "y", P, 20));
	out.push(`<path class="hole" d="${rollers.join("")}"/>`);
	out.push(`<path data-part="pins" class="iso-line roller" d=""/>`);
	return out.join("");
}

/** The housings at both ends. The first is open towards us, the second away from us. */
function housing(x: number, w: number, open: boolean) {
	const plan = box(x, -38, w, 76, 4);
	const out = [
		t.solid(t.slab(plan, 18, 62, 4, 1), "hi", "copper", t.seam(plan, 72, 4, "mid")),
		t.screws(k.corners(plan, 7), 80, 2.6),
		t.solid(t.slab(box(x + 12, -18, w - 24, 36, 3), 80, 4), "mid", "ink"),
	];
	for (let i = 0; i < 3; i++) {
		out.push(
			`<path class="hole" d="${t.quad([
				[x + 10, 38, 42 + i * 8],
				[x + w - 10, 38, 42 + i * 8],
				[x + w - 10, 38, 45 + i * 8],
				[x + 10, 38, 45 + i * 8],
			])}"/>`
		);
	}
	if (open) out.push(`<path class="hole" d="${t.quad(mouth)}"/>`);
	return out.join("");
}
const mouth: k.Point3[] = [
	[IN, -27, BELT],
	[IN, 27, BELT],
	[IN, 27, BELT + 25],
	[IN, -27, BELT + 25],
];

function item(look: keyof typeof MARKS) {
	const half = SIZE / 2;
	const plan = box(-half, -half, SIZE, SIZE, 5);
	const holes: k.Plane[] = k.corners(plan, 8);
	// Each size keeps the mark clear of the rivets
	const { path, size } = MARKS[look];
	// Two loose plates before the blow, one riveted plate after it
	const raw =
		t.solid(t.slab(plan, BELT + 1, 7, 5, 0.6), "mid", look) +
		t.solid(t.slab(plan, BELT + 11, 7, 5, 0.6), "hi", look) +
		`<path class="hole" d="${holes.map(([x, y]) => k.ring(x, y, 2.6, BELT + 18, P, 16)).join("")}"/>`;
	const made =
		t.solid(t.slab(plan, BELT + 1, 12, 5, 0.8), "hi", look, t.seam(plan, BELT + 7, 5, "mid")) +
		`<g transform="${k.topMatrix([-size / 2, -size / 2], BELT + 13, P)}"><path class="mark-${look}" transform="scale(${size / 200})" d="${path}"/></g>` +
		holes.map(([x, y]) => t.dome([x, y, BELT + 13], 3.4)).join("");
	return `<g data-part="item"><g data-part="raw">${raw}</g><g data-part="made">${made}</g></g>`;
}

function ram() {
	const block = box(-19, -19, 38, 38, 3);
	return (
		t.solid(t.slab(box(-22, -22, 44, 44, 4), 0, 9, 4, 0.8), "hi", "ink") +
		t.solid(t.slab(block, 9, 66, 3), "hi", "paper", t.seam(block, 16, 3, "mid"))
	);
}

const STAGES = { index: 0.75, drop: 0.24, hold: 0.16, rise: 0.6 };
type Stage = keyof typeof STAGES;
const NEXT: Record<Stage, Stage> = { index: "drop", drop: "hold", hold: "rise", rise: "index" };

export const LINE: Model = {
	width: WIDTH,
	height: HEIGHT,
	label: "Strike the next plate",
	art: [
		DEFS,
		t.bench(BENCH, 14),
		t.screws(k.corners(BENCH, 13), 0, 3),
		hammer(),
		belt(),
		housing(IN - 48, 48, true),
		t.sweep("line-mouth", mouth, [300, 0, 0]),
		`<g data-part="items" clip-path="url(#line-mouth)">${ITEMS.map(item).reverse().join("")}</g>`,
		part("ram", ram()),
		arm(),
		housing(OUT, 58, false),
	].join(""),
	start(svg) {
		const [ramEl, itemsEl, slats, pins, spokes] = ["ram", "items", "slats", "pins", "spokes"].map(
			(name) => parts(svg, name)[0]
		);
		// Drawn from the back, so the last one is the first to leave. The third one starts under the hammer, and those past it are finished
		const items = parts(svg, "item")
			.reverse()
			.map((el, i) => ({
				el,
				raw: el.children[0],
				made: el.children[1],
				slot: 2 - i,
				done: i < 2,
			}));
		let stage: Stage = "drop";
		let clock = 0;
		let count = 0;
		let turn = 0;
		let run = 0;
		const draw = () => {
			const shift = stage === "index" ? smooth(clock) : 0;
			for (const { el, raw, made, slot, done } of items) {
				const x = (slot + shift) * PITCH;
				t.move(el, [x, 0, 0]);
				el.setAttribute("visibility", x > 2 * PITCH + 2 ? "hidden" : "visible");
				raw.setAttribute("display", done ? "none" : "inline");
				made.setAttribute("display", done ? "inline" : "none");
			}
			const down = { index: 0, drop: clock * clock, hold: 1, rise: 1 - smooth(clock) }[stage];
			t.move(ramEl, [0, 0, RAM_UP + (BELT + 17 - RAM_UP) * down]);
			const moved = (run + shift) * PITCH;
			const lines: string[] = [];
			for (let x = -150 + (moved % 10); x < 150; x += 10) {
				lines.push(k.lineOnTop([x, -27], [x, 27], BELT + 0.6, P));
			}
			slats.setAttribute("d", lines.join(""));
			const dots: string[] = [];
			for (let x = -78; x <= 78; x += 26) {
				const a = moved / 6;
				dots.push(
					k.segment(
						[x - 4.6 * Math.cos(a), 33, 26 + 4.6 * Math.sin(a)],
						[x + 4.6 * Math.cos(a), 33, 26 - 4.6 * Math.sin(a)],
						P
					)
				);
			}
			pins.setAttribute("d", dots.join(""));
			spokes.setAttribute("d", t.spokes(41, -67, 112, 31, turn));
		};
		draw();
		return {
			step(seconds) {
				clock = Math.min(1, clock + seconds / STAGES[stage]);
				turn -= seconds * 3;
				let landed = false;
				if (clock >= 1) {
					if (stage === "drop") {
						landed = true;
						count++;
						for (const one of items) if (one.slot === 0) one.done = true;
					}
					if (stage === "index") {
						run++;
						for (const one of items) {
							one.slot++;
							if (one.slot > 2) {
								one.slot = -3;
								one.done = false;
								itemsEl.prepend(one.el);
							}
						}
					}
					stage = NEXT[stage];
					clock = 0;
				}
				draw();
				return landed;
			},
			readout: () => `${count} riveted · one blow each`,
		};
	},
};
