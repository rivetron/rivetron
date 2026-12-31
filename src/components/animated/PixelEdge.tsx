"use client";

import { useEffect, useRef } from "react";
import { type Rgb, readPalette } from "./Strata";

const ROWS = 16;
const FRAME_MS = 80;

/** A steady random number from 0 to 1 for a cell */
function noise(x: number, y: number) {
	const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
	return n - Math.floor(n);
}
const wrap = (v: number, by: number) => ((v % by) + by) % by;

/**
 * The ink breaks up into grains, and sparks fly off it. Returns which of the five tones a cell
 * has: 0 is the paper, 2 is ember and 4 is the ink. `y` runs from the paper's side to the ink's,
 * `t` is in seconds.
 */
function sparks(x: number, y: number, t: number) {
	const own = noise(x, 11);
	if (own > 0.8) {
		const way = wrap(own * 900 + t * (4 + own * 6), ROWS * 2.2);
		const behind = y - (ROWS - 1 - way);
		if (behind >= 0 && behind < 1) return 2;
		if (behind >= 1 && behind < 3) return y < ROWS * 0.6 ? 1 : 3;
	}
	const grain = noise(x, y);
	const fill = (y / (ROWS - 2)) ** 2.2;
	if (grain > fill) return 0;
	// Some grains still glow
	return noise(y, x) > 0.86 && Math.sin(t * 2 + grain * 50) > 0 ? 2 : 4;
}

/** Where paper meets ink, in pixels. Paper is above the ink, or below it with `flip`. */
export function PixelEdge({ flip = false }: { flip?: boolean }) {
	const ref = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = ref.current;
		const ctx = canvas?.getContext("2d");
		const box = canvas?.parentElement;
		if (!canvas || !ctx || !box) return;

		const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
		let palette: Rgb[] = readPalette(canvas);
		let image = ctx.createImageData(1, ROWS);

		const draw = (t: number) => {
			const { width, data } = image;
			for (let row = 0; row < ROWS; row++) {
				const y = flip ? ROWS - 1 - row : row;
				for (let x = 0; x < width; x++) {
					const [r, g, b] = palette[sparks(x, y, t)];
					const i = (row * width + x) * 4;
					data[i] = r;
					data[i + 1] = g;
					data[i + 2] = b;
					data[i + 3] = 255;
				}
			}
			ctx.putImageData(image, 0, 0);
		};
		const redraw = () => draw(still ? 4 : performance.now() / 1000);

		const measure = () => {
			const pixel = box.clientHeight / ROWS;
			const width = Math.ceil(box.clientWidth / pixel);
			canvas.width = width;
			canvas.height = ROWS;
			canvas.style.width = `${width * pixel}px`;
			image = ctx.createImageData(width, ROWS);
			redraw();
		};
		// The theme is a class on <html>
		const read = () => {
			palette = readPalette(canvas);
			redraw();
		};

		const resize = new ResizeObserver(measure);
		resize.observe(box);
		const changes = new MutationObserver(read);
		changes.observe(document.documentElement, { attributeFilter: ["class"] });

		let frame = 0;
		let last = 0;
		const loop = (now: number) => {
			frame = requestAnimationFrame(loop);
			if (now - last < FRAME_MS) return;
			last = now;
			draw(now / 1000);
		};
		const visible = new IntersectionObserver(([entry]) => {
			cancelAnimationFrame(frame);
			if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
		});
		visible.observe(box);
		return () => {
			cancelAnimationFrame(frame);
			resize.disconnect();
			changes.disconnect();
			visible.disconnect();
		};
	}, [flip]);

	// A plain edge stands in for the canvas until it draws, and without JavaScript
	return (
		<div
			aria-hidden="true"
			className={`relative h-16 overflow-hidden from-background from-70% to-foreground to-70% md:h-24 ${flip ? "bg-linear-to-t" : "bg-linear-to-b"}`}
		>
			<canvas
				ref={ref}
				className="absolute top-0 left-0 h-full max-w-none [image-rendering:pixelated]"
			/>
		</div>
	);
}
