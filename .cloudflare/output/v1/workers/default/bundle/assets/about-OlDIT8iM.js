import { L as createLucideIcon, M as Leaf, g as Button, h as Reveal, i as WhatsAppButton, p as BotanicalDivider, ut as Link, x as siteConfig } from "./router-BNa6aVNW.js";
import { t as ArrowRight } from "./arrow-right-8wuGozvu.js";
import { t as PageHero } from "./page-hero-C_TfpFUi.js";
import { t as require_jsx_runtime } from "./jsx-runtime-D-Mh6w1I.js";
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Compass = createLucideIcon("Compass", [["path", {
	d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
	key: "9ktpf1"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]);
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var HeartHandshake = createLucideIcon("HeartHandshake", [
	["path", {
		d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
		key: "c3ymky"
	}],
	["path", {
		d: "M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66",
		key: "4oyue0"
	}],
	["path", {
		d: "m18 15-2-2",
		key: "60u0ii"
	}],
	["path", {
		d: "m15 18-2-2",
		key: "6p76be"
	}]
]);
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Target = createLucideIcon("Target", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "6",
		key: "1vlfrh"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "2",
		key: "1c9p78"
	}]
]);
// src/routes/about.tsx?tsr-split=component
var import_jsx_runtime = require_jsx_runtime();
var values = [
	{
		icon: Target,
		title: "Our Mission",
		body: "To make pure, single-ingredient Indian fruit, vegetable, leaf, flower, and root powders easy to enjoy in busy modern kitchens—with complete transparency about what goes into every pouch."
	},
	{
		icon: Compass,
		title: "Our Vision",
		body: "A pantry in every home where real whole foods, natural hues, and time-honoured Indian ingredients replace synthetic colours, artificial flavours, and overly processed mixes."
	},
	{
		icon: Leaf,
		title: "Quality Commitment",
		body: "Careful washing, hand sorting, gentle dehydration, small-batch milling, and airtight packing. No added sugar, salt, preservatives, starches, or flow agents—ever."
	},
	{
		icon: HeartHandshake,
		title: "Our Philosophy",
		body: "Respect the harvest, keep processing minimal, and share food the way we prepare it for our own family—simple, honest, aromatic, and thoughtfully packed."
	}
];
function AboutPage() {
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(PageHero, {
		eyebrow: "Our Story",
		title: "Rooted in Nature, Inspired by Tradition.",
		subtitle: "Born from the warmth of traditional Indian homes, Amrutha Nature Foods celebrates real ingredients prepared with patience and honesty."
	}), /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		className: "bg-cream surface-editorial py-16 sm:py-24",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-1 items-center gap-12 lg:grid-cols-12",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Reveal, {
						className: "lg:col-span-5 flex justify-center",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative flex flex-col items-center",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "h-64 w-64 sm:h-72 sm:w-72 overflow-hidden rounded-full ring-4 ring-golden/55 shadow-botanical-lg bg-deep-green",
								children: /* @__PURE__ */ import_jsx_runtime.jsxs("picture", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("source", {
									srcSet: siteConfig.logo.url,
									type: "image/webp"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("img", {
									src: siteConfig.logo.fallbackUrl ?? siteConfig.logo.url,
									alt: siteConfig.logo.alt,
									width: siteConfig.logo.width,
									height: siteConfig.logo.height,
									className: "h-full w-full object-cover"
								})] })
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-5 font-serif text-xl italic text-forest text-center",
								children: "“Good food begins with pure, unhurried ingredients.”"
							})]
						})
					}), /* @__PURE__ */ import_jsx_runtime.jsxs(Reveal, {
						className: "lg:col-span-7 space-y-5",
						delayMs: 100,
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs font-semibold uppercase tracking-[0.26em] text-golden-dark",
								children: "How We Began"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-serif text-4xl font-medium text-forest leading-tight",
								children: "From Family Courtyards to Everyday Kitchens"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-base leading-relaxed text-ink",
								children: "In traditional Indian homes, drying curry leaves in the shade, slicing ginger for sonth, and preserving seasonal gooseberries or rose petals was simply part of daily life. Amrutha Nature Foods carries that familiar care forward for today's pace."
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-base leading-relaxed text-ink-muted",
								children: "Every powder in our range begins with a single real ingredient. We clean and sort carefully, dehydrate gently to preserve natural colour and fragrance, and mill in small batches—leaving out added sugars, synthetic dyes, fillers, and preservatives."
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-base leading-relaxed text-ink-muted",
								children: "We make no exaggerated promises—just honest, aromatic kitchen ingredients you can see, smell, and enjoy in drinks, dals, breads, sweets, chutneys, and festive meals."
							})
						]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(BotanicalDivider, { className: "my-16" }),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-1 gap-6 md:grid-cols-2",
					children: values.map((item, i) => {
						const Icon = item.icon;
						return /* @__PURE__ */ import_jsx_runtime.jsx(Reveal, {
							delayMs: i % 2 * 80,
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "h-full rounded-[var(--radius-lg)] border border-border-soft bg-white p-8 shadow-botanical card-lift",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/8 text-forest",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Icon, {
											className: "h-5 w-5",
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "mt-5 font-serif text-3xl font-medium text-forest",
										children: item.title
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "mt-3 text-sm sm:text-base leading-relaxed text-ink-muted",
										children: item.body
									})
								]
							})
						}, item.title);
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-16 flex flex-col sm:flex-row items-center justify-center gap-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						asChild: true,
						size: "lg",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
							to: "/products",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Explore Our Products" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							})]
						})
					}), /* @__PURE__ */ import_jsx_runtime.jsx(WhatsAppButton, {
						label: "Talk to Us on WhatsApp",
						variant: "gold",
						size: "lg"
					})]
				})
			]
		})
	})] });
}
export { AboutPage as component };
