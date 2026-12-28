import { t as require_jsx_runtime } from "./jsx-runtime-D-Mh6w1I.js";
import { D as MessageCircle, E as Package, L as createLucideIcon, h as Reveal, p as BotanicalDivider, ut as Link, v as formatINR, w as ShoppingBag } from "./router-BNa6aVNW.js";
import { t as comboBundles } from "./bundles-D_8osdVH.js";
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronDown = createLucideIcon("ChevronDown", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]);
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleCheck = createLucideIcon("CircleCheck", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var RefreshCcw = createLucideIcon("RefreshCcw", [
	["path", {
		d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
		key: "14sxne"
	}],
	["path", {
		d: "M3 3v5h5",
		key: "1xhq8a"
	}],
	["path", {
		d: "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16",
		key: "1hlbsb"
	}],
	["path", {
		d: "M16 16h5v5",
		key: "ccwih5"
	}]
]);
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Truck = createLucideIcon("Truck", [
	["path", {
		d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",
		key: "wrbu53"
	}],
	["path", {
		d: "M15 18H9",
		key: "1lyqi6"
	}],
	["path", {
		d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
		key: "lysw3i"
	}],
	["circle", {
		cx: "17",
		cy: "18",
		r: "2",
		key: "332jqn"
	}],
	["circle", {
		cx: "7",
		cy: "18",
		r: "2",
		key: "19iecd"
	}]
]);
var colour_from_plant_asset_default = {
	url: "/media/brand/colour-from-plant.webp",
	fallbackUrl: "/media/brand/section-left-basket-like-example.png",
	alt: "Overhead woven bamboo tray holding fresh curry leaves, moringa leaves, bananas, amla, carrots, tomato, lemon, ginger, sliced beetroot, and crimson rose petals",
	width: 1050,
	height: 1400,
	mimeType: "image/webp"
};
// src/components/site/high-priority-sections.tsx
var import_jsx_runtime = require_jsx_runtime();
var orderSteps = [
	{
		step: "01",
		icon: ShoppingBag,
		title: "Pick Your Powders",
		body: "Browse all 18 single-ingredient powders or starter combos and choose your preferred pack size (50 g, 100 g, 250 g, or 500 g)."
	},
	{
		step: "02",
		icon: MessageCircle,
		title: "Message Us on WhatsApp",
		body: "Tap \"Order via WhatsApp\" to open a pre-filled message straight to our team—no sign-up or lengthy checkout required."
	},
	{
		step: "03",
		icon: Truck,
		title: "Confirm & Receive Fresh",
		body: "We confirm availability, delivery charges, and payment details on WhatsApp before packing and dispatching across India."
	}
];
function HowToOrderSection() {
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		id: "how-to-order",
		"aria-labelledby": "how-to-order-heading",
		className: "bg-cream surface-editorial py-16 sm:py-20 border-b border-border-soft/70",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Reveal, {
				className: "mx-auto max-w-2xl text-center",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs font-semibold uppercase tracking-[0.26em] text-golden-dark",
						children: "Simple WhatsApp Ordering"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						id: "how-to-order-heading",
						className: "mt-2 font-serif text-4xl sm:text-5xl font-medium text-forest",
						children: "How to Order in 3 Easy Steps"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(BotanicalDivider, {})
				]
			}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "mt-10 grid grid-cols-1 gap-6 md:grid-cols-3",
				children: orderSteps.map((item, i) => {
					const Icon = item.icon;
					return /* @__PURE__ */ import_jsx_runtime.jsx(Reveal, {
						delayMs: i * 70,
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative h-full rounded-[var(--radius-lg)] border border-border-soft bg-white p-6 sm:p-7 shadow-botanical card-lift",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-golden",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Icon, {
											className: "h-5 w-5",
											"aria-hidden": "true"
										})
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-serif text-4xl font-semibold text-golden/55 leading-none",
										children: item.step
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "mt-5 font-serif text-2xl font-semibold text-forest",
									children: item.title
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "mt-2 text-sm leading-relaxed text-ink-muted",
									children: item.body
								})
							]
						})
					}, item.step);
				})
			})]
		})
	});
}
var comparisonRows = [
	{
		feature: "Ingredients",
		amrutha: "100% whole ingredient",
		commercial: "Often mixed with starch"
	},
	{
		feature: "Sugar and salt",
		amrutha: "None added",
		commercial: "May be added"
	},
	{
		feature: "Colour",
		amrutha: "Natural pigment",
		commercial: "Often synthetic dyes"
	},
	{
		feature: "Preservatives",
		amrutha: "None",
		commercial: "Often treated"
	}
];
function ComparisonSection() {
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		id: "why-amrutha",
		"aria-labelledby": "comparison-heading",
		className: "bg-white py-12 sm:py-16 border-b border-border-soft/70",
		children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
			children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "overflow-hidden rounded-[var(--radius-xl)] border border-border-soft bg-white shadow-botanical",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid w-full grid-cols-1 lg:grid-cols-12 lg:h-[460px]",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "relative lg:col-span-5 h-[260px] sm:h-[340px] lg:h-full bg-cream-soft overflow-hidden",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("picture", {
							className: "absolute inset-0 h-full w-full",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("source", {
								srcSet: colour_from_plant_asset_default.url,
								type: "image/webp"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("img", {
								src: colour_from_plant_asset_default.fallbackUrl ?? colour_from_plant_asset_default.url,
								alt: colour_from_plant_asset_default.alt,
								width: colour_from_plant_asset_default.width,
								height: colour_from_plant_asset_default.height,
								loading: "lazy",
								decoding: "async",
								className: "h-full w-full object-cover object-[42%_center]"
							})]
						})
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "lg:col-span-7 flex flex-col justify-center bg-white px-6 py-9 sm:px-10 sm:py-10 lg:px-12 xl:px-16 lg:py-10",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs(Reveal, {
							className: "max-w-xl",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									id: "comparison-heading",
									className: "font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-medium leading-[1.06] tracking-tight text-forest",
									children: "The colour comes    from the plant"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "mt-2.5 max-w-md text-sm leading-relaxed text-ink-muted",
									children: "No dyes, no fillers. Just the ingredient, gently dried and finely ground."
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "mt-6 w-full overflow-x-auto",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs("table", {
										className: "w-full min-w-[320px] border-collapse text-left",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
											className: "border-b border-forest/20",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("th", {
													className: "py-2 pr-4 text-xs font-normal text-ink-muted w-[30%]",
													children: /* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "sr-only",
														children: "Attribute"
													})
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("th", {
													className: "py-2 pr-4 font-serif text-lg sm:text-xl font-medium text-forest w-[36%]",
													children: "Amrutha"
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("th", {
													className: "py-2 text-xs font-normal text-ink-muted w-[34%]",
													children: "Typical store powders"
												})
											]
										}) }), /* @__PURE__ */ import_jsx_runtime.jsx("tbody", {
											className: "divide-y divide-border-soft/80",
											children: comparisonRows.map((row) => /* @__PURE__ */ import_jsx_runtime.jsxs("tr", { children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("td", {
													className: "py-2.5 pr-4 text-xs sm:text-sm text-ink-muted",
													children: row.feature
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("td", {
													className: "py-2.5 pr-4 text-xs sm:text-sm font-semibold text-ink",
													children: row.amrutha
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("td", {
													className: "py-2.5 text-xs sm:text-sm text-ink-muted",
													children: row.commercial
												})
											] }, row.feature))
										})]
									})
								})
							]
						})
					})]
				})
			})
		})
	});
}
function ComboBundlesSection() {
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		id: "combo-packs",
		"aria-labelledby": "combo-packs-heading",
		className: "w-full surface-order-band text-cream",
		children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-0",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "lg:col-span-4 lg:pr-10",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						id: "combo-packs-heading",
						className: "font-serif text-3xl sm:text-4xl font-medium tracking-tight text-cream leading-tight",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
							to: "/combos",
							className: "hover:text-golden transition-colors",
							children: "Better together"
						})
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "mt-1.5 text-xs sm:text-sm text-cream/75",
						children: [
							"Three combos, one WhatsApp message.",
							" ",
							/* @__PURE__ */ import_jsx_runtime.jsx(Link, {
								to: "/combos",
								className: "text-golden font-medium underline-offset-4 hover:underline whitespace-nowrap",
								children: "View combos →"
							})
						]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "lg:col-span-8 lg:border-l lg:border-cream/20 lg:pl-10 divide-y divide-cream/18",
					children: comboBundles.map((bundle) => {
						const ingredientSummary = bundle.items.map((item) => item.shortName).join(", ");
						return /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
							to: "/combos",
							className: "group grid grid-cols-12 items-center gap-2 py-3.5 first:pt-0 last:pb-0 sm:py-4 transition-colors",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "col-span-5 sm:col-span-4 font-serif text-lg sm:text-xl font-medium text-cream group-hover:text-golden transition-colors",
									children: bundle.name
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "col-span-4 sm:col-span-5 text-xs text-cream/72 truncate",
									children: ingredientSummary
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "col-span-3 sm:col-span-3 flex items-baseline justify-end gap-1.5 whitespace-nowrap",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-xs text-cream/55 line-through",
										children: formatINR(bundle.compareAtINR)
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-sm sm:text-base font-semibold text-golden",
										children: formatINR(bundle.priceINR)
									})]
								})
							]
						}, bundle.id);
					})
				})]
			})
		})
	});
}
function ShippingPolicyCard() {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "mt-10 rounded-[var(--radius-lg)] border border-border-soft bg-white p-6 sm:p-8 shadow-botanical",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-xs font-semibold uppercase tracking-[0.24em] text-golden-dark",
				children: "Shipping & Care"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
				className: "mt-2 font-serif text-3xl font-medium text-forest",
				children: "Delivery & Replacement Policy"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "mt-6 grid grid-cols-1 gap-6 md:grid-cols-3",
				children: [
					{
						icon: Package,
						title: "Careful Small-Batch Packing",
						body: "Orders are packed cleanly in moisture-safe pouches/jars to preserve colour and aroma during transit."
					},
					{
						icon: Truck,
						title: "Dispatch & Delivery",
						body: "Orders are typically dispatched within 1–2 business days after confirmation. Pan-India delivery timelines and shipping charges are shared on WhatsApp before payment."
					},
					{
						icon: RefreshCcw,
						title: "Damaged Pack Support",
						body: "If a parcel arrives torn or damaged in transit, share a quick photo within 24 hours of delivery on WhatsApp and our team will help arrange a replacement."
					}
				].map((item) => {
					const Icon = item.icon;
					return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest/8 text-forest",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Icon, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "font-serif text-xl font-semibold text-forest",
								children: item.title
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm leading-relaxed text-ink-muted",
								children: item.body
							})
						]
					}, item.title);
				})
			})
		]
	});
}
export { CircleCheck as a, ShippingPolicyCard as i, ComparisonSection as n, ChevronDown as o, HowToOrderSection as r, ComboBundlesSection as t };
