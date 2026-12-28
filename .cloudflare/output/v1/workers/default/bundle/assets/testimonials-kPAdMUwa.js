import { t as require_jsx_runtime } from "./jsx-runtime-D-Mh6w1I.js";
import { L as createLucideIcon, h as Reveal } from "./router-BNa6aVNW.js";
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Quote = createLucideIcon("Quote", [["path", {
	d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
	key: "rib7q0"
}], ["path", {
	d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
	key: "1ymkrd"
}]]);
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Star = createLucideIcon("Star", [["path", {
	d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
	key: "r04s7s"
}]]);
// src/data/testimonials.ts
var testimonials = [
	{
		id: "r1",
		name: "Lakshmi Narayanan",
		city: "Hyderabad",
		rating: 5,
		product: "Curry Leaf Powder",
		text: "The aroma the moment you open the jar reminds me of freshly picked karivepaku from our backyard. I sprinkle it on hot rice with ghee and add it to buttermilk every afternoon."
	},
	{
		id: "r2",
		name: "Ananya Deshmukh",
		city: "Bengaluru",
		rating: 5,
		product: "Beetroot Powder",
		text: "Such a clean, vivid ruby colour without any artificial dye. My children love the pink dosas and chapatis I make with just a spoonful mixed into the batter."
	},
	{
		id: "r3",
		name: "Raghavendra Rao",
		city: "Vijayawada",
		rating: 5,
		product: "Amla Powder",
		text: "Finely ground, genuinely tangy, and no gritty residue. Ordering directly through WhatsApp was quick and the packing arrived neatly sealed."
	},
	{
		id: "r4",
		name: "Meera Krishnan",
		city: "Chennai",
		rating: 5,
		product: "Butterfly Pea Flower Powder",
		text: "Stunning royal blue colour for iced drinks when guests visit. Adding a few drops of lemon juice turns the glass violet—everyone asks where I bought it."
	},
	{
		id: "r5",
		name: "Prashanth Kulkarni",
		city: "Pune",
		rating: 4,
		product: "Tomato Powder",
		text: "Very handy pantry staple when cooking weeknight dals and rasam. Tangy and concentrated, with zero added salt so I can season dishes the way I like."
	},
	{
		id: "r6",
		name: "Kavitha Reddy",
		city: "Secunderabad",
		rating: 5,
		product: "Moringa Leaf Powder",
		text: "Fresh shade-dried green colour and mild earthy taste. I mix half a spoon into roti dough and soups without overpowering the rest of the meal."
	}
];
// src/components/site/testimonials.tsx
var import_jsx_runtime = require_jsx_runtime();
function Testimonials({ items, className }) {
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: className ?? "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3",
		children: items.map((review, index) => /* @__PURE__ */ import_jsx_runtime.jsx(Reveal, {
			delayMs: index % 3 * 80,
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
				className: "flex h-full flex-col justify-between rounded-[var(--radius-lg)] border border-border-soft bg-white p-6 shadow-botanical card-lift",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex items-center gap-1",
						"aria-label": `Rated ${review.rating} out of 5 stars`,
						children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ import_jsx_runtime.jsx(Star, {
							className: i < review.rating ? "h-4 w-4 fill-golden text-golden" : "h-4 w-4 text-border-soft",
							"aria-hidden": "true"
						}, i))
					}), /* @__PURE__ */ import_jsx_runtime.jsx(Quote, {
						className: "h-5 w-5 text-golden/55",
						"aria-hidden": "true"
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "mt-4 text-sm leading-relaxed text-ink",
					children: [
						"“",
						review.text,
						"”"
					]
				})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("footer", {
					className: "mt-5 pt-4 border-t border-border-soft/75 flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "font-serif text-lg font-semibold text-forest leading-tight",
						children: review.name
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-ink-muted",
						children: review.city
					})] }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "rounded-full bg-cream-soft px-3 py-1 text-[11px] font-medium text-forest",
						children: review.product
					})]
				})]
			})
		}, review.id))
	});
}
export { testimonials as n, Testimonials as t };
