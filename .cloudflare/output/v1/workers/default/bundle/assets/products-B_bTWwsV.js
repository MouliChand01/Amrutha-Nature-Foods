import { a as __toESM, n as require_react, t as require_jsx_runtime } from "./jsx-runtime-D-Mh6w1I.js";
import { _ as cn, c as productCategories, h as Reveal, i as WhatsAppButton, l as products, s as goalTagOptions } from "./router-BNa6aVNW.js";
import { t as PageHero } from "./page-hero-C_TfpFUi.js";
import { t as ProductCard } from "./product-card-DhM-pwvO.js";
// src/routes/products/index.tsx?tsr-split=component
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProductsPage() {
	const [activeCategory, setActiveCategory] = import_react.useState("All");
	const [activeGoal, setActiveGoal] = import_react.useState("All");
	const filtered = products.filter((item) => {
		const matchesCat = activeCategory === "All" || item.category === activeCategory;
		const matchesGoal = activeGoal === "All" || item.goalTags.includes(activeGoal);
		return matchesCat && matchesGoal;
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(PageHero, {
		eyebrow: "Our Products",
		title: "Wholesome foods, made the traditional way",
		subtitle: "Explore our range, see what goes into each product and order directly on WhatsApp."
	}), /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		className: "bg-cream surface-editorial py-10 sm:py-14",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mb-8 space-y-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex flex-wrap items-center justify-center gap-2",
						role: "tablist",
						"aria-label": "Filter products by category",
						children: ["All", ...productCategories].map((category) => {
							const selected = activeCategory === category;
							const count = category === "All" ? products.length : products.filter((p) => p.category === category).length;
							return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								role: "tab",
								"aria-selected": selected,
								onClick: () => setActiveCategory(category),
								className: cn("inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full px-4 text-xs sm:text-[13px] font-medium transition-all cursor-pointer border", selected ? "border-forest bg-forest text-cream shadow-botanical" : "border-border-soft bg-white text-ink-muted hover:border-forest/40 hover:text-forest"),
								children: [
									category,
									"\xA0",
									/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "opacity-75",
										children: [
											"(",
											count,
											")"
										]
									})
								]
							}, category);
						})
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "border-t border-border-soft/60 pt-4 text-center",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mb-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted",
								children: "Shop by Use"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-center justify-center gap-1.5",
								role: "group",
								"aria-label": "Filter products by routine or lifestyle goal",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => setActiveGoal("All"),
									className: cn("inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full px-3 text-xs font-medium border transition-colors cursor-pointer", activeGoal === "All" ? "border-golden bg-golden/25 text-deep-green" : "border-border-soft bg-white text-ink-muted hover:border-golden/60 hover:text-forest"),
									children: "Any use"
								}), goalTagOptions.map((goal) => {
									const selected = activeGoal === goal;
									return /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setActiveGoal(selected ? "All" : goal),
										className: cn("inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full px-3 text-xs font-medium border transition-colors cursor-pointer", selected ? "border-golden bg-golden/25 text-deep-green" : "border-border-soft bg-white text-ink-muted hover:border-golden/60 hover:text-forest"),
										children: goal
									}, goal);
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-2.5 text-[11px] text-ink-muted",
								children: "Culinary & everyday routine tags only — our powders are wholesome foods, not medical treatments."
							})
						]
					})]
				}),
				filtered.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-[var(--radius-lg)] border border-border-soft bg-white p-10 text-center shadow-botanical",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "font-serif text-2xl text-forest",
							children: "No matching products"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "mt-2 text-sm text-ink-muted",
							children: [
								"Try clearing one of the filters to browse all ",
								products.length,
								" natural powders."
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => {
								setActiveCategory("All");
								setActiveGoal("All");
							},
							className: "mt-4 rounded-full border border-forest/30 px-5 py-2 text-sm font-medium text-forest hover:bg-forest/5 cursor-pointer",
							children: "Reset filters"
						})
					]
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3",
					children: filtered.map((product, index) => index < 3 ? /* @__PURE__ */ import_jsx_runtime.jsx(ProductCard, {
						product,
						priority: true
					}, product.slug) : /* @__PURE__ */ import_jsx_runtime.jsx(Reveal, {
						delayMs: index % 3 * 60,
						children: /* @__PURE__ */ import_jsx_runtime.jsx(ProductCard, { product })
					}, product.slug))
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-16 rounded-[var(--radius-lg)] border border-golden/35 bg-white p-8 text-center shadow-botanical",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-serif text-3xl font-medium text-forest",
							children: "Looking for Custom Packs or Bulk Orders?"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink-muted",
							children: "We welcome family combo packs, festive gifting hampers, and kitchen bulk enquiries. Reach out on WhatsApp and we'll help you put together the right selection."
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "mt-6",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(WhatsAppButton, {
								label: "Ask About Combo & Bulk Packs",
								customMessage: "Namaste Amrutha Nature Foods! I would like to enquire about combo packs or bulk orders."
							})
						})
					]
				})
			]
		})
	})] });
}
export { ProductsPage as component };
