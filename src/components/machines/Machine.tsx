"use client";

import { type RefObject, useEffect, useImperativeHandle, useRef } from "react";
import type { Model } from "./draw";

export type MachineHandle = { drive: () => void };

type Props = {
	ref?: RefObject<MachineHandle | null>;
	model: Model;
	/** Called when something that a person asked for lands */
	onHit?: () => void;
	className?: string;
};

/** How much faster it goes once someone asks for the next one */
const HURRY = 2.4;

export function Machine({ ref, model, onHit, className }: Props) {
	const svgRef = useRef<SVGSVGElement>(null);
	const readout = useRef<HTMLSpanElement>(null);
	const drive = useRef(() => {});
	const hit = useRef(onHit);

	useEffect(() => {
		hit.current = onHit;
	}, [onHit]);

	useImperativeHandle(ref, () => ({ drive: () => drive.current() }));

	useEffect(() => {
		const svg = svgRef.current;
		if (!svg) return;
		const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
		const machine = model.start(svg);
		let asked = false;
		const tell = () => {
			if (readout.current) readout.current.textContent = machine.readout();
		};
		// Without motion, a click goes straight to the next thing that lands
		const jump = () => {
			for (let i = 0; i < 400 && !machine.step(0.04); i++);
			tell();
		};
		drive.current = () => {
			if (still) jump();
			else asked = true;
		};
		if (still) jump();
		tell();
		svg.dataset.ready = "";

		let frame = 0;
		let last = 0;
		const loop = (now: number) => {
			frame = requestAnimationFrame(loop);
			const seconds = Math.min(0.04, (now - last) / 1000);
			last = now;
			if (machine.step(seconds * (asked ? HURRY : 1)) && asked) {
				asked = false;
				hit.current?.();
			}
			tell();
		};
		const visible = new IntersectionObserver(([entry]) => {
			cancelAnimationFrame(frame);
			if (!entry.isIntersecting || still) return;
			last = performance.now();
			frame = requestAnimationFrame(loop);
		});
		visible.observe(svg);
		return () => {
			cancelAnimationFrame(frame);
			visible.disconnect();
		};
	}, [model]);

	return (
		<button type="button" className={`machine ${className ?? ""}`} onClick={() => drive.current()}>
			<span className="sr-only">{model.label}</span>
			<svg
				ref={svgRef}
				viewBox={`0 0 ${model.width} ${model.height}`}
				aria-hidden="true"
				className="opacity-0 transition-opacity duration-700 data-ready:opacity-100"
				suppressHydrationWarning
				// biome-ignore lint/security/noDangerouslySetInnerHtml: drawn by the model, no input
				dangerouslySetInnerHTML={{ __html: model.art }}
			/>
			<span
				ref={readout}
				aria-hidden="true"
				className="label mt-1 hidden text-center normal-case! tabular-nums md:block"
			/>
		</button>
	);
}
