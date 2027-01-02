"use client";

import { useEffect, useState } from "react";

/** The current year. The page is static, so it starts from the year it was built in. */
export function Year({ built }: { built: number }) {
	const [year, setYear] = useState(built);

	useEffect(() => setYear(new Date().getFullYear()), []);

	return year;
}
