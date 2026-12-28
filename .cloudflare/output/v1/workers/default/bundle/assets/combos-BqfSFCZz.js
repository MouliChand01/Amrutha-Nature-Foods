import { I as Check, g as Button, h as Reveal, i as WhatsAppButton, u as useOrderBag, ut as Link, v as formatINR, w as ShoppingBag } from "./router-BNa6aVNW.js";
import { t as ArrowRight } from "./arrow-right-8wuGozvu.js";
import { t as comboBundles } from "./bundles-D_8osdVH.js";
import { t as PageHero } from "./page-hero-C_TfpFUi.js";
import { t as ProductImage } from "./product-image-DvecvkqE.js";
import { t as Badge } from "./badge-DLH3KAfz.js";
import { t as require_jsx_runtime } from "./jsx-runtime-D-Mh6w1I.js";
// src/routes/combos.tsx?tsr-split=component
var import_jsx_runtime = require_jsx_runtime();
function CombosPage() {
	const { addItem } = useOrderBag();
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(PageHero, {
		eyebrow: "Better Together",
		title: "Curated Combo Packs",
		subtitle: "Three thoughtful pairings from our pantry—bundled with savings and ready to order in one quick WhatsApp message."
	}), /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		className: "bg-cream surface-editorial py-12 sm:py-16",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-1 gap-7 md:grid-cols-3",
				children: comboBundles.map((bundle, idx) => {
					const savings = bundle.compareAtINR - bundle.priceINR;
					const gridLayout = bundle.items.length === 3 ? "grid-cols-3" : bundle.items.length === 4 ? "grid-cols-2 grid-rows-2" : "grid-cols-2";
					return /* @__PURE__ */ import_jsx_runtime.jsx(Reveal, {
						delayMs: idx * 70,
						className: "h-full",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
							className: "flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border-soft bg-white shadow-botanical card-lift",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: `relative grid h-48 sm:h-52 ${gridLayout} gap-1 bg-cream-soft p-1.5`,
								children: [bundle.items.map((item) => /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
									to: "/products/$slug",
									params: { slug: item.slug },
									className: "h-full w-full overflow-hidden rounded-xl",
									"aria-label": item.name,
									children: /* @__PURE__ */ import_jsx_runtime.jsx(ProductImage, {
										asset: item.image,
										priority: true,
										className: "h-full w-full aspect-auto",
										imgClassName: "object-[50%_72%] hover:scale-105"
									})
								}, item.slug)), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "absolute left-3.5 top-3.5",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Badge, {
										variant: "gold",
										className: "bg-cream/95 backdrop-blur-sm text-deep-green shadow-sm",
										children: bundle.tag
									})
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-1 flex-col p-6",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-baseline justify-between gap-3",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
											className: "font-serif text-3xl font-semibold text-forest leading-tight",
											children: bundle.name
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "text-right shrink-0",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-xl font-semibold text-ink",
												children: formatINR(bundle.priceINR)
											}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "ml-1.5 text-xs text-ink-muted line-through",
												children: formatINR(bundle.compareAtINR)
											})]
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "mt-1.5 text-xs font-semibold text-forest/85",
										children: [
											bundle.packLabel,
											" · Save ",
											formatINR(savings)
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "mt-3 text-sm leading-relaxed text-ink-muted",
										children: bundle.subtitle
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "mt-4 border-t border-border-soft/70 pt-4",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2",
											children: "What's Included"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("ul", {
											className: "space-y-1.5",
											children: bundle.items.map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs("li", {
												className: "flex items-center gap-2 text-sm text-ink",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, {
													className: "h-3.5 w-3.5 shrink-0 text-forest",
													"aria-hidden": "true"
												}), /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
													to: "/products/$slug",
													params: { slug: item.slug },
													className: "hover:text-forest hover:underline underline-offset-4 transition-colors",
													children: item.name
												})]
											}, item.slug))
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "mt-auto pt-6 space-y-2.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
											type: "button",
											variant: "gold",
											className: "w-full",
											onClick: () => addItem({
												id: `combo::${bundle.id}`,
												name: bundle.name,
												packLabel: bundle.packLabel,
												unitPriceINR: bundle.priceINR,
												imageUrl: bundle.items[0]?.image.url ?? "/media/brand/amrutha-logo.webp",
												imageAlt: bundle.name,
												href: "/combos"
											}, 1, true),
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShoppingBag, {
												className: "h-4 w-4 shrink-0",
												"aria-hidden": "true"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Add Combo to Bag" })]
										}), /* @__PURE__ */ import_jsx_runtime.jsx(WhatsAppButton, {
											label: "Quick Order via WhatsApp",
											customMessage: `Namaste Amrutha Nature Foods! I would like to order the *${bundle.name}* (${bundle.packLabel} — ${formatINR(bundle.priceINR)}). Please share availability and delivery details.`,
											variant: "outline",
											size: "sm",
											className: "w-full"
										})]
									})
								]
							})]
						})
					}, bundle.id);
				})
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mt-14 rounded-[var(--radius-lg)] border border-golden/35 bg-white p-8 text-center shadow-botanical",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "font-serif text-3xl font-medium text-forest",
						children: "Want to Build Your Own Custom Combo?"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink-muted",
						children: "Mix any powders from our 18-product pantry for family packs or festive gift hampers. Message us on WhatsApp and we'll prepare a custom quote."
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mt-6 flex flex-col sm:flex-row items-center justify-center gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(WhatsAppButton, {
							label: "Build a Custom Combo",
							customMessage: "Namaste Amrutha Nature Foods! I would like to build a custom combo pack."
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							asChild: true,
							variant: "outline",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
								to: "/products",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Browse All 18 Products" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								})]
							})
						})]
					})
				]
			})]
		})
	})] });
}
export { CombosPage as component };
