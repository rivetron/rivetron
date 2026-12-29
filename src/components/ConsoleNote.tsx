"use client";

import { useEffect } from "react";

// The mark from public/logo.svg. Each character is two square pixels, one above the other.
const LOGO = `
     ▄▄████████████
  ▄████████████████
 ▄█████████████████
▄██████████████████
██████████████████▀
█████████████████▀
███████████████▀
██████▀▀▀▀▀▀▀
███▀    ▄▄▄▄▄▄▄
█▀       ████████▄
█        ▀█████████▄
           ▀▀███████
`;

// The console leaves gaps between block characters, so the cells are filled from behind instead,
// in the console's own text colour. Each one reaches a pixel under its neighbours.
const CELL =
	"font: 12px/12px Menlo, Consolas, monospace; padding: 1px 1px 2px 0; margin: 0 -1px -1px 0;";
const FILL: Record<string, string> = {
	"█": "background: currentColor",
	"▀": "background: linear-gradient(currentColor 50%, transparent 50%)",
	"▄": "background: linear-gradient(transparent 50%, currentColor 50%)",
};

let greeted = false;

/** Shows the logo to whoever opens the console. */
export function ConsoleNote() {
	useEffect(() => {
		if (greeted) return;
		greeted = true;
		const styles: string[] = [];
		const text = LOGO.replace(/█+|▀+|▄+|[ \n]+/g, (run) => {
			styles.push(`${CELL} ${FILL[run[0]] ?? ""}`);
			return `%c${run.replace(/[█▀▄]/g, " ")}`;
		});
		console.log(text, ...styles);
	}, []);

	return null;
}
