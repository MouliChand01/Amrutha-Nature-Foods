import { C as Sparkles, F as Clock, L as createLucideIcon, _ as cn } from "./router-BNa6aVNW.js";
import { t as require_jsx_runtime } from "./jsx-runtime-D-Mh6w1I.js";
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Lightbulb = createLucideIcon("Lightbulb", [
	["path", {
		d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
		key: "1gvzjb"
	}],
	["path", {
		d: "M9 18h6",
		key: "x1upvd"
	}],
	["path", {
		d: "M10 22h4",
		key: "ceow96"
	}]
]);
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Users = createLucideIcon("Users", [
	["path", {
		d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
		key: "1yyitq"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}],
	["path", {
		d: "M22 21v-2a4 4 0 0 0-3-3.87",
		key: "kshegd"
	}],
	["path", {
		d: "M16 3.13a4 4 0 0 1 0 7.75",
		key: "1da9ce"
	}]
]);
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var UtensilsCrossed = createLucideIcon("UtensilsCrossed", [
	["path", {
		d: "m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8",
		key: "n7qcjb"
	}],
	["path", {
		d: "M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7",
		key: "d0u48b"
	}],
	["path", {
		d: "m2.1 21.8 6.4-6.3",
		key: "yn04lh"
	}],
	["path", {
		d: "m19 5-7 7",
		key: "194lzd"
	}]
]);
// src/components/site/preparation-guide.tsx
var import_jsx_runtime = require_jsx_runtime();
function PreparationGuideView({ productName, guide, className }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: cn("rounded-[var(--radius-lg)] border border-border-soft bg-white p-6 sm:p-8 shadow-botanical", className),
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-wrap items-center gap-3 pb-5 border-b border-border-soft/80",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
					className: "inline-flex items-center gap-2 rounded-full bg-cream-soft px-3.5 py-1.5 text-xs font-semibold text-forest",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(Clock, {
							className: "h-3.5 w-3.5 text-golden-dark",
							"aria-hidden": "true"
						}),
						"Prep time: ",
						guide.prepTime
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
					className: "inline-flex items-center gap-2 rounded-full bg-cream-soft px-3.5 py-1.5 text-xs font-semibold text-forest",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(Users, {
							className: "h-3.5 w-3.5 text-golden-dark",
							"aria-hidden": "true"
						}),
						"Servings: ",
						guide.servings
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mt-6 grid grid-cols-1 gap-8 md:grid-cols-12",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "md:col-span-5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
						className: "flex items-center gap-2 font-serif text-2xl font-semibold text-forest",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(UtensilsCrossed, {
							className: "h-4 w-4 text-golden-dark",
							"aria-hidden": "true"
						}), "What You Need"]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("ul", {
						className: "mt-3.5 space-y-2.5 text-sm text-ink",
						children: guide.whatYouNeed.map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs("li", {
							className: "flex items-start gap-2.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								"aria-hidden": "true",
								className: "mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-golden"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: item })]
						}, item))
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "md:col-span-7",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
						className: "font-serif text-2xl font-semibold text-forest",
						children: ["How to Prepare ", productName]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("ol", {
						className: "mt-3.5 space-y-3.5",
						children: guide.steps.map((step, index) => /* @__PURE__ */ import_jsx_runtime.jsxs("li", {
							className: "flex items-start gap-3.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest text-xs font-semibold text-cream",
								children: index + 1
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "pt-0.5 text-sm leading-relaxed text-ink",
								children: step
							})]
						}, step))
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mt-7 grid grid-cols-1 gap-4 md:grid-cols-2",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-2xl bg-cream p-5 border border-golden/30",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-forest",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, {
							className: "h-3.5 w-3.5 text-golden-dark",
							"aria-hidden": "true"
						}), "Serving Suggestion"]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-2 text-sm leading-relaxed text-ink",
						children: guide.servingSuggestion
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-2xl bg-forest/[0.04] p-5 border border-forest/12",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-forest",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Lightbulb, {
							className: "h-3.5 w-3.5 text-golden-dark",
							"aria-hidden": "true"
						}), "Helpful Kitchen Tips"]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("ul", {
						className: "mt-2 space-y-1.5 text-sm leading-relaxed text-ink",
						children: guide.tips.map((tip) => /* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: ["• ", tip] }, tip))
					})]
				})]
			})
		]
	});
}
export { PreparationGuideView as t };
