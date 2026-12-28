import { a as __toESM, n as require_react, t as require_jsx_runtime } from "./jsx-runtime-D-Mh6w1I.js";
import { E as Package, F as Clock, I as Check, L as createLucideIcon, _ as cn, g as Button, i as WhatsAppButton, n as Route, p as BotanicalDivider, u as useOrderBag, ut as Link, v as formatINR, w as ShoppingBag } from "./router-BNa6aVNW.js";
import { t as ShieldCheck } from "./shield-check-C8KB1neM.js";
import { t as Badge } from "./badge-DLH3KAfz.js";
import { t as ProductImage } from "./product-image-DvecvkqE.js";
import { t as ProductCard } from "./product-card-DhM-pwvO.js";
import { t as PreparationGuideView } from "./preparation-guide-DcG_tXiK.js";
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowLeft = createLucideIcon("ArrowLeft", [["path", {
	d: "m12 19-7-7 7-7",
	key: "1l729n"
}], ["path", {
	d: "M19 12H5",
	key: "x3x0zl"
}]]);
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Sprout = createLucideIcon("Sprout", [
	["path", {
		d: "M7 20h10",
		key: "e6iznv"
	}],
	["path", {
		d: "M10 20c5.5-2.5.8-6.4 3-10",
		key: "161w41"
	}],
	["path", {
		d: "M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z",
		key: "9gtqwd"
	}],
	["path", {
		d: "M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z",
		key: "bkxnd2"
	}]
]);
// src/routes/products/$slug.tsx?tsr-split=component
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProductDetailPage() {
	const { product, related } = Route.useLoaderData();
	const [selectedIdx, setSelectedIdx] = import_react.useState(0);
	const { addItem } = useOrderBag();
	const activePack = product.packSizes[selectedIdx] ?? product.packSizes[0];
	import_react.useEffect(() => {
		setSelectedIdx(0);
	}, [product.slug]);
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "bg-cream pt-28 pb-20 sm:pt-32",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mb-8",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
						to: "/products",
						className: "inline-flex items-center gap-2 text-sm font-medium text-forest hover:text-deep-green transition-colors",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowLeft, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Back to All Products" })]
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "lg:col-span-6",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "mx-auto max-w-md lg:max-w-none overflow-hidden rounded-[var(--radius-xl)] border border-border-soft bg-white shadow-botanical-lg",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(ProductImage, {
								asset: product.image,
								priority: true,
								className: "aspect-[4/3] sm:aspect-square",
								imgClassName: "object-[50%_72%]"
							})
						})
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "lg:col-span-6 space-y-6",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(Badge, {
									variant: "gold",
									children: product.category
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
									className: "mt-3 font-serif text-4xl sm:text-5xl font-medium text-forest leading-tight",
									children: product.name
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "mt-2 font-serif text-xl italic text-ink-muted",
									children: product.tagline
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "mt-4 flex flex-wrap gap-2",
									children: product.goalTags.map((tag) => /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "inline-flex items-center rounded-full bg-forest/[0.08] px-3 py-1 text-xs font-medium text-forest border border-forest/12",
										children: tag
									}, tag))
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "mt-2.5 text-sm leading-relaxed text-ink-muted",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "font-semibold text-forest",
											children: "Best enjoyed for:"
										}),
										" ",
										product.bestForNote
									]
								})
							] }),
							activePack && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-baseline gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-3xl font-semibold text-ink",
									children: formatINR(activePack.priceINR)
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-sm text-ink-muted",
									children: [
										"for ",
										activePack.label,
										" pack"
									]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-base leading-relaxed text-ink",
								children: product.longDescription
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-2.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs font-semibold uppercase tracking-[0.2em] text-forest",
									children: "Select Pack Size"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "flex flex-wrap gap-2.5",
									children: product.packSizes.map((pack, idx) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => setSelectedIdx(idx),
										className: cn("rounded-full px-5 py-2.5 text-sm font-medium border transition-all cursor-pointer", idx === selectedIdx ? "border-forest bg-forest text-cream shadow-botanical" : "border-border-soft bg-white text-ink hover:border-forest/45"),
										children: [
											pack.label,
											" · ",
											formatINR(pack.priceINR)
										]
									}, pack.label))
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-2 gap-2.5 sm:gap-3 pt-2",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
										type: "button",
										variant: "gold",
										className: "w-full h-11 px-3 text-xs sm:h-12 sm:px-6 sm:text-base",
										onClick: () => {
											if (!activePack) return;
											addItem({
												id: `${product.slug}::${activePack.label}`,
												name: product.name,
												packLabel: activePack.label,
												unitPriceINR: activePack.priceINR,
												imageUrl: product.image.url,
												imageAlt: product.image.alt,
												href: `/products/${product.slug}`
											}, 1, true);
										},
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShoppingBag, {
											className: "h-4 w-4 shrink-0",
											"aria-hidden": "true"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Add to Bag" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(WhatsAppButton, {
										productName: product.name,
										packSize: activePack?.label,
										label: "WhatsApp",
										variant: "outline",
										className: "w-full h-11 px-3 text-xs sm:hidden"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(WhatsAppButton, {
										productName: product.name,
										packSize: activePack?.label,
										label: "Order via WhatsApp",
										variant: "outline",
										className: "hidden sm:inline-flex w-full h-12 px-6 text-base"
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-1 gap-4 rounded-[var(--radius-lg)] border border-border-soft bg-white p-6 shadow-botanical sm:grid-cols-2",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
										className: "flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-forest",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sprout, {
											className: "h-4 w-4 text-golden-dark",
											"aria-hidden": "true"
										}), "Ingredients"]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "mt-2 text-sm text-ink",
										children: product.ingredients.join(", ")
									})] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
										className: "flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-forest",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Clock, {
											className: "h-4 w-4 text-golden-dark",
											"aria-hidden": "true"
										}), "Shelf Life"]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "mt-2 text-sm text-ink",
										children: product.shelfLife
									})] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
										className: "flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-forest",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Package, {
											className: "h-4 w-4 text-golden-dark",
											"aria-hidden": "true"
										}), "Storage"]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "mt-2 text-sm text-ink",
										children: product.storage
									})] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
										className: "flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-forest",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, {
											className: "h-4 w-4 text-golden-dark",
											"aria-hidden": "true"
										}), "Our Promise"]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "mt-2 text-sm text-ink",
										children: "No added sugar, colours, or preservatives."
									})] })
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-serif text-2xl font-semibold text-forest",
								children: "Key Highlights"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("ul", {
								className: "mt-3 space-y-2",
								children: product.highlights.map((h) => /* @__PURE__ */ import_jsx_runtime.jsxs("li", {
									className: "flex items-start gap-2.5 text-sm text-ink",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, {
										className: "h-4 w-4 shrink-0 mt-0.5 text-forest",
										"aria-hidden": "true"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: h })]
								}, h))
							})] })
						]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "mt-16 grid grid-cols-1 gap-6 md:grid-cols-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-[var(--radius-lg)] border border-border-soft bg-white p-7 shadow-botanical",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-serif text-3xl font-medium text-forest",
							children: "Origin Note"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-3 text-sm sm:text-base leading-relaxed text-ink-muted",
							children: product.originNote
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-[var(--radius-lg)] border border-border-soft bg-white p-7 shadow-botanical",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-serif text-3xl font-medium text-forest",
							children: "Traditional Method"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-3 text-sm sm:text-base leading-relaxed text-ink-muted",
							children: product.traditionalMethod
						})]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "mt-16",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "text-center mb-8",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs font-semibold uppercase tracking-[0.26em] text-golden-dark",
								children: "Kitchen Guide"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
								className: "mt-2 font-serif text-4xl font-medium text-forest",
								children: ["How to Prepare ", product.name]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(BotanicalDivider, {})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsx(PreparationGuideView, {
						productName: product.name,
						guide: product.preparation
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "mt-20",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-semibold uppercase tracking-[0.26em] text-golden-dark",
							children: "You May Also Enjoy"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "mt-1 font-serif text-4xl font-medium text-forest",
							children: "Related Natural Powders"
						})] }), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							asChild: true,
							variant: "outline",
							size: "sm",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
								to: "/products",
								children: "View Full Catalogue"
							})
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "grid grid-cols-1 gap-7 md:grid-cols-3",
						children: related.map((item) => /* @__PURE__ */ import_jsx_runtime.jsx(ProductCard, {
							product: item,
							compact: true
						}, item.slug))
					})]
				})
			]
		})
	});
}
export { ProductDetailPage as component };
