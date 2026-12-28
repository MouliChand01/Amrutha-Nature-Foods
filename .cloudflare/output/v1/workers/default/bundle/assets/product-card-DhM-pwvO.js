import { a as __toESM, n as require_react, t as require_jsx_runtime } from "./jsx-runtime-D-Mh6w1I.js";
import { I as Check, _ as cn, g as Button, u as useOrderBag, ut as Link, v as formatINR, w as ShoppingBag } from "./router-BNa6aVNW.js";
import { t as ArrowRight } from "./arrow-right-8wuGozvu.js";
import { t as Badge } from "./badge-DLH3KAfz.js";
import { t as ProductImage } from "./product-image-DvecvkqE.js";
// src/components/site/product-card.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function ProductCard({ product, compact = false, priority = false }) {
	const [selectedIdx, setSelectedIdx] = import_react.useState(0);
	const [justAdded, setJustAdded] = import_react.useState(false);
	const { addItem } = useOrderBag();
	const activePack = product.packSizes[selectedIdx] ?? product.packSizes[0];
	function handleAddToBag() {
		if (!activePack) return;
		addItem({
			id: `${product.slug}::${activePack.label}`,
			name: product.name,
			packLabel: activePack.label,
			unitPriceINR: activePack.priceINR,
			imageUrl: product.image.url,
			imageAlt: product.image.alt,
			href: `/products/${product.slug}`
		});
		setJustAdded(true);
		window.setTimeout(() => setJustAdded(false), 1200);
	}
	return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
		className: "group flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border-soft bg-white shadow-botanical card-lift",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
			to: "/products/$slug",
			params: { slug: product.slug },
			className: "relative block overflow-hidden",
			"aria-label": `View details for ${product.name}`,
			children: [/* @__PURE__ */ import_jsx_runtime.jsx(ProductImage, {
				asset: product.image,
				priority,
				className: "aspect-[16/10] sm:aspect-[4/3]",
				imgClassName: "object-[50%_72%] group-hover:scale-105"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "absolute left-3 top-3",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Badge, {
					variant: "gold",
					className: "bg-cream/92 backdrop-blur-sm text-deep-green shadow-sm",
					children: product.category
				})
			})]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex flex-1 flex-col p-4 sm:p-5",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
						className: "font-serif text-[1.45rem] font-semibold text-forest leading-tight",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
							to: "/products/$slug",
							params: { slug: product.slug },
							className: "hover:text-deep-green transition-colors",
							children: product.name
						})
					}), activePack && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "shrink-0 text-base font-semibold text-ink",
						children: formatINR(activePack.priceINR)
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1.5 text-sm leading-snug text-ink-muted line-clamp-2",
					children: product.description
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mt-2.5 flex flex-wrap gap-1.5",
					children: product.goalTags.slice(0, 2).map((tag) => /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "inline-flex items-center rounded-full bg-forest/[0.07] px-2.5 py-0.5 text-[11px] font-medium text-forest",
						children: tag
					}, tag))
				}),
				!compact && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "mt-2.5 text-xs text-ink-muted line-clamp-1",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-semibold text-forest",
							children: "Ingredients:"
						}),
						" ",
						product.ingredients.join(", ")
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("ul", {
					className: "mt-2 space-y-1",
					children: product.highlights.slice(0, 2).map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs("li", {
						className: "flex items-start gap-2 text-xs text-ink",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, {
							className: "h-3.5 w-3.5 shrink-0 mt-0.5 text-forest",
							"aria-hidden": "true"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: item })]
					}, item))
				})] }),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mt-3 pt-3 border-t border-border-soft/70",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex flex-wrap items-center gap-1.5",
						role: "group",
						"aria-label": `Pack sizes for ${product.name}`,
						children: product.packSizes.map((pack, idx) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setSelectedIdx(idx),
							className: cn("rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors cursor-pointer border", idx === selectedIdx ? "border-forest bg-forest text-cream" : "border-border-soft bg-cream/60 text-ink-muted hover:border-forest/40 hover:text-forest"),
							children: pack.label
						}, pack.label))
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-auto flex flex-row gap-2 pt-3.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						asChild: true,
						variant: "outline",
						size: "sm",
						className: "flex-1 px-3",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
							to: "/products/$slug",
							params: { slug: product.slug },
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "View Details" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							})]
						})
					}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						type: "button",
						variant: "gold",
						size: "sm",
						onClick: handleAddToBag,
						className: "flex-1 px-3",
						children: justAdded ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, {
							className: "h-3.5 w-3.5 shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Added" })] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShoppingBag, {
							className: "h-3.5 w-3.5 shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Add to Bag" })] })
					})]
				})
			]
		})]
	});
}
export { ProductCard as t };
