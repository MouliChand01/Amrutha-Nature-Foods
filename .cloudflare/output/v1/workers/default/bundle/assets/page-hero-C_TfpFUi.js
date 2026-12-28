import { _ as cn, m as BotanicalLeafBranch } from "./router-BNa6aVNW.js";
import { t as require_jsx_runtime } from "./jsx-runtime-D-Mh6w1I.js";
// src/components/site/page-hero.tsx
var import_jsx_runtime = require_jsx_runtime();
function PageHero({ eyebrow, title, subtitle, className, children }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: cn("relative overflow-hidden surface-order-band pt-32 pb-16 sm:pt-36 sm:pb-20 text-cream", className),
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(BotanicalLeafBranch, { className: "pointer-events-none absolute -right-10 top-10 h-[210px] w-[120px] opacity-45 sm:opacity-100 sm:-right-3 sm:top-14 sm:h-[300px] sm:w-[170px] text-golden/35 -scale-x-100" }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-left",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "max-w-2xl lg:max-w-3xl",
				children: [
					eyebrow && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs font-semibold uppercase tracking-[0.26em] text-golden",
						children: eyebrow
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
						className: "mt-3 font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-medium leading-[1.08] tracking-tight text-cream",
						children: title
					}),
					subtitle && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-cream/85",
						children: subtitle
					}),
					children && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mt-7",
						children
					})
				]
			})
		})]
	});
}
export { PageHero as t };
