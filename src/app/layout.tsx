import "./globals.css";

import type { Metadata, Viewport } from "next";
import { DM_Sans, Geist_Mono, Manrope } from "next/font/google";
import localFont from "next/font/local";

import { Reveal } from "@/components/animated/Reveal";
import { ConsoleNote } from "@/components/ConsoleNote";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

import { Footer } from "@/containers/Footer";
import { Header } from "@/containers/Header";

import { DATA } from "@/data/data";

import { cx } from "@/utils/tailwind";

// Same type as tejastn10.com: Manrope for display, DM Sans for text, Geist Mono for labels and
// code, Geist Pixel Square for the one emphasis phrase per headline
const manrope = Manrope({
	subsets: ["latin"],
	variable: "--font-manrope",
	display: "swap",
});

const dmSans = DM_Sans({
	subsets: ["latin"],
	variable: "--font-dm-sans",
	display: "swap",
});

const geistMono = Geist_Mono({
	subsets: ["latin"],
	variable: "--font-geist-mono",
	display: "swap",
});

// Straight from the file: "geist/font/pixel" would make the page load all five pixel faces
const geistPixel = localFont({
	src: "../../node_modules/geist/dist/fonts/geist-pixel/GeistPixel-Square.woff2",
	variable: "--font-geist-pixel-square",
	weight: "500",
	display: "swap",
	adjustFontFallback: false,
});

export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#f2eee7" },
		{ media: "(prefers-color-scheme: dark)", color: "#341e13" },
	],
};

export const metadata: Metadata = {
	metadataBase: new URL(DATA.url),
	title: {
		default: DATA.name,
		template: `%s | ${DATA.name}`,
	},
	description: DATA.description,
	openGraph: {
		title: `${DATA.name}`,
		description: DATA.description,
		siteName: `${DATA.name}`,
		locale: "en_US",
		type: "website",
	},
	// The picture is app/opengraph-image.png
	twitter: { card: "summary_large_image" },
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	verification: {
		google: "",
		yandex: "",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			id="top"
			suppressHydrationWarning
			className={cx(manrope.variable, dmSans.variable, geistMono.variable, geistPixel.variable)}
		>
			<head>
				<script
					// biome-ignore lint/security/noDangerouslySetInnerHtml: one static line, no input
					dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
				/>
			</head>
			<body className="antialiased">
				<ThemeProvider attribute="class" defaultTheme="light">
					<Header />
					<main>{children}</main>
					<Footer />
					<Reveal />
					<ConsoleNote />
				</ThemeProvider>
			</body>
		</html>
	);
}
