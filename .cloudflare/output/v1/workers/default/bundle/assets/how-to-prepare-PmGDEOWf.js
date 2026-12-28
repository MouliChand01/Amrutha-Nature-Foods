import { a as __toESM, n as require_react, t as require_jsx_runtime } from "./jsx-runtime-D-Mh6w1I.js";
import { _ as cn, g as Button, h as Reveal, l as products, u as useOrderBag, ut as Link, w as ShoppingBag } from "./router-BNa6aVNW.js";
import { t as ArrowRight } from "./arrow-right-8wuGozvu.js";
import { t as PageHero } from "./page-hero-C_TfpFUi.js";
import { t as ProductImage } from "./product-image-DvecvkqE.js";
import { t as PreparationGuideView } from "./preparation-guide-DcG_tXiK.js";
// src/routes/how-to-prepare.tsx?tsr-split=component
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function HowToPreparePage() {
	const [selectedSlug, setSelectedSlug] = import_react.useState(products[0]?.slug ?? "");
	const { addItem } = useOrderBag();
	const activeProduct = products.find((p) => p.slug === selectedSlug) ?? products[0];
	const activePack = activeProduct?.packSizes[0];
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(PageHero, {
		eyebrow: "Kitchen Guides",
		title: "How to Prepare Every Powder",
		subtitle: "Simple, practical ways to stir, whisk, brew, and cook with each Amrutha Nature Foods ingredient."
	}), /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		className: "bg-cream surface-editorial py-14 sm:py-20",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "flex flex-wrap items-center justify-center gap-2 pb-10",
				role: "tablist",
				"aria-label": "Choose a product guide",
				children: products.map((product) => {
					const active = product.slug === activeProduct?.slug;
					return /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						role: "tab",
						"aria-selected": active,
						onClick: () => setSelectedSlug(product.slug),
						className: cn("rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium border transition-all cursor-pointer", active ? "border-forest bg-forest text-cream shadow-botanical" : "border-border-soft bg-white text-ink-muted hover:border-forest/45 hover:text-forest"),
						children: product.shortName
					}, product.slug);
				})
			}), activeProduct && /* @__PURE__ */ import_jsx_runtime.jsxs(Reveal, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mb-6 grid grid-cols-1 items-center gap-6 rounded-[var(--radius-lg)] border border-border-soft bg-white p-5 sm:p-6 shadow-botanical sm:grid-cols-12",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mx-auto w-44 sm:mx-0 sm:w-auto sm:col-span-4 lg:col-span-3",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "overflow-hidden rounded-2xl border border-border-soft",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(ProductImage, {
							asset: activeProduct.image,
							priority: true,
							className: "aspect-square",
							imgClassName: "object-[50%_72%]"
						})
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "sm:col-span-8 lg:col-span-9 space-y-3",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-semibold uppercase tracking-[0.24em] text-golden-dark",
							children: activeProduct.category
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-serif text-3xl sm:text-4xl font-medium text-forest",
							children: activeProduct.name
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm sm:text-base leading-relaxed text-ink-muted max-w-2xl",
							children: activeProduct.description
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-2.5 pt-2 sm:max-w-md sm:gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								asChild: true,
								variant: "outline",
								size: "sm",
								className: "w-full h-10 px-3",
								children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
									to: "/products/$slug",
									params: { slug: activeProduct.slug },
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "View Details" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									})]
								})
							}), /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								type: "button",
								variant: "gold",
								size: "sm",
								className: "w-full h-10 px-3",
								onClick: () => {
									if (!activePack) return;
									addItem({
										id: `${activeProduct.slug}::${activePack.label}`,
										name: activeProduct.name,
										packLabel: activePack.label,
										unitPriceINR: activePack.priceINR,
										imageUrl: activeProduct.image.url,
										imageAlt: activeProduct.image.alt,
										href: `/products/${activeProduct.slug}`
									}, 1, true);
								},
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShoppingBag, {
									className: "h-3.5 w-3.5 shrink-0",
									"aria-hidden": "true"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Add to Bag" })]
							})]
						})
					]
				})]
			}), /* @__PURE__ */ import_jsx_runtime.jsx(PreparationGuideView, {
				productName: activeProduct.name,
				guide: activeProduct.preparation
			})] }, activeProduct.slug)]
		})
	})] });
}
export { HowToPreparePage as component };
