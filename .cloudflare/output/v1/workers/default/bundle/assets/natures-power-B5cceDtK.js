import { L as createLucideIcon, M as Leaf, g as Button, h as Reveal, l as products, p as BotanicalDivider, ut as Link } from "./router-BNa6aVNW.js";
import { t as ArrowRight } from "./arrow-right-8wuGozvu.js";
import { t as Sun } from "./sun-CVFlibCE.js";
import { t as PageHero } from "./page-hero-C_TfpFUi.js";
import { t as ProductImage } from "./product-image-DvecvkqE.js";
import { t as Badge } from "./badge-DLH3KAfz.js";
import { t as require_jsx_runtime } from "./jsx-runtime-D-Mh6w1I.js";
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Droplets = createLucideIcon("Droplets", [["path", {
	d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
	key: "1ptgy4"
}], ["path", {
	d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
	key: "1sl1rz"
}]]);
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Flower2 = createLucideIcon("Flower2", [
	["path", {
		d: "M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1",
		key: "3pnvol"
	}],
	["circle", {
		cx: "12",
		cy: "8",
		r: "2",
		key: "1822b1"
	}],
	["path", {
		d: "M12 10v12",
		key: "6ubwww"
	}],
	["path", {
		d: "M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z",
		key: "9hd38g"
	}],
	["path", {
		d: "M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z",
		key: "ufn41s"
	}]
]);
// src/routes/natures-power.tsx?tsr-split=component
var import_jsx_runtime = require_jsx_runtime();
var methods = [
	{
		icon: Leaf,
		title: "Careful Selection",
		text: "We pick ripe seasonal fruits, tender leaves, vibrant roots, and fragrant petals—sorted by hand before washing."
	},
	{
		icon: Droplets,
		title: "Clean Preparation",
		text: "Every ingredient is rinsed thoroughly in clean water, trimmed or deseeded carefully, and sliced thin for even drying."
	},
	{
		icon: Sun,
		title: "Gentle Drying",
		text: "Leafy herbs and petals are shade-dried to guard delicate green and floral hues; fruits and vegetables are slowly dehydrated at low heat."
	},
	{
		icon: Flower2,
		title: "Fine Small-Batch Milling",
		text: "Ground in small lots without starches, salt, sugar, or artificial flow agents so aroma stays vivid inside every sealed pouch."
	}
];
function NaturesPowerPage() {
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ import_jsx_runtime.jsx(PageHero, {
			eyebrow: "Origins & Craft",
			title: "The Power of Nature in Every Ingredient",
			subtitle: "Good food begins with good ingredients. Here is what goes into ours, and why traditional food practices still matter."
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("section", {
			className: "bg-cream surface-editorial py-16 sm:py-20",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Reveal, {
					className: "mx-auto max-w-2xl text-center",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-semibold uppercase tracking-[0.26em] text-golden-dark",
							children: "Our Craft"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "mt-2 font-serif text-4xl sm:text-5xl font-medium text-forest",
							children: "Traditional Methods, Thoughtfully Kept"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(BotanicalDivider, {})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4",
					children: methods.map((method, i) => {
						const Icon = method.icon;
						return /* @__PURE__ */ import_jsx_runtime.jsx(Reveal, {
							delayMs: i * 70,
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "h-full rounded-[var(--radius-lg)] border border-border-soft bg-white p-6 shadow-botanical card-lift",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-forest text-golden",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Icon, {
											className: "h-5 w-5",
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "mt-4 font-serif text-2xl font-semibold text-forest",
										children: method.title
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "mt-2 text-sm leading-relaxed text-ink-muted",
										children: method.text
									})
								]
							})
						}, method.title);
					})
				})]
			})
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("section", {
			className: "bg-white py-16 sm:py-24 border-y border-border-soft/70",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs(Reveal, {
						className: "mx-auto max-w-2xl text-center mb-14",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs font-semibold uppercase tracking-[0.26em] text-golden-dark",
								children: "Ingredient Library"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "mt-2 font-serif text-4xl sm:text-5xl font-medium text-forest",
								children: "Every Colour Straight from the Earth"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "mt-3 text-base text-ink-muted",
								children: [
									"Explore the origins and drying approach behind all ",
									products.length,
									" ingredients in our pantry."
								]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2",
						children: products.map((product, index) => /* @__PURE__ */ import_jsx_runtime.jsx(Reveal, {
							delayMs: index % 2 * 60,
							className: "h-full",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
								className: "flex h-full flex-row items-center gap-3.5 sm:gap-4 overflow-hidden rounded-[var(--radius-lg)] border border-border-soft bg-cream/55 p-3 sm:p-4 shadow-botanical card-lift",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Link, {
									to: "/products/$slug",
									params: { slug: product.slug },
									className: "h-24 w-24 sm:h-36 sm:w-36 shrink-0 overflow-hidden rounded-xl sm:rounded-2xl border border-border-soft bg-cream-soft",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(ProductImage, {
										asset: product.image,
										className: "h-full w-full aspect-square",
										imgClassName: "object-[50%_72%]"
									})
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex min-w-0 flex-1 flex-col justify-between space-y-1 sm:space-y-1.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												"aria-hidden": "true",
												className: "h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full border border-black/10 shrink-0",
												style: { backgroundColor: product.colourAccent }
											}), /* @__PURE__ */ import_jsx_runtime.jsx(Badge, {
												variant: "outline",
												className: "px-2 py-0.5 text-[10px] sm:px-2.5 sm:text-[11px]",
												children: product.category
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
											className: "mt-1 sm:mt-1.5 font-serif text-xl sm:text-[1.45rem] font-semibold text-forest leading-tight truncate",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
												to: "/products/$slug",
												params: { slug: product.slug },
												className: "hover:underline underline-offset-4",
												children: product.name
											})
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "mt-0.5 sm:mt-1 text-xs sm:text-sm text-ink-muted leading-snug line-clamp-2",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "font-semibold text-forest",
													children: "Origin:"
												}),
												" ",
												product.originNote
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "mt-0.5 sm:mt-1 hidden sm:block text-sm text-ink-muted leading-snug line-clamp-2",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "font-semibold text-forest",
													children: "Method:"
												}),
												" ",
												product.traditionalMethod
											]
										})
									] }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "pt-0.5 sm:pt-1",
										children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
											to: "/products/$slug",
											params: { slug: product.slug },
											className: "inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-forest hover:text-golden-dark transition-colors",
											children: [
												"Explore ",
												product.shortName,
												/* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, {
													className: "h-3.5 w-3.5",
													"aria-hidden": "true"
												})
											]
										})
									})]
								})]
							})
						}, product.slug))
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mt-16 text-center",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							asChild: true,
							size: "lg",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
								to: "/products",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Browse the Full Collection" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								})]
							})
						})
					})
				]
			})
		})
	] });
}
export { NaturesPowerPage as component };
