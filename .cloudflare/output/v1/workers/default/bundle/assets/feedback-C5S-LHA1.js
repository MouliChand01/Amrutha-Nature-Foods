import { L as createLucideIcon, g as Button, i as WhatsAppButton, ut as Link } from "./router-BNa6aVNW.js";
import { n as testimonials, t as Testimonials } from "./testimonials-kPAdMUwa.js";
import { t as PageHero } from "./page-hero-C_TfpFUi.js";
import { t as require_jsx_runtime } from "./jsx-runtime-D-Mh6w1I.js";
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MessageSquarePlus = createLucideIcon("MessageSquarePlus", [
	["path", {
		d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
		key: "1lielz"
	}],
	["path", {
		d: "M12 7v6",
		key: "lw1j43"
	}],
	["path", {
		d: "M9 10h6",
		key: "9gxzsh"
	}]
]);
// src/routes/feedback.tsx?tsr-split=component
var import_jsx_runtime = require_jsx_runtime();
function FeedbackPage() {
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(PageHero, {
		eyebrow: "Customer Stories",
		title: "What our customers say",
		subtitle: "Words from the families who have made our foods part of their table."
	}), /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		className: "bg-cream surface-editorial py-16 sm:py-20",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx(Testimonials, { items: testimonials }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mt-16 rounded-[var(--radius-xl)] border border-golden/35 bg-white p-8 sm:p-12 text-center shadow-botanical",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(MessageSquarePlus, {
						className: "mx-auto h-10 w-10 text-forest",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "mt-4 font-serif text-3xl sm:text-4xl font-medium text-forest",
						children: "Have You Tried Our Powders?"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mx-auto mt-2.5 max-w-xl text-sm sm:text-base text-ink-muted",
						children: "We love hearing how you use Amrutha Nature Foods in your recipes—from pink beetroot chapatis to morning amla drinks. Send us a note on WhatsApp or via our enquiry form."
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(WhatsAppButton, {
							label: "Share Feedback on WhatsApp",
							customMessage: "Namaste Amrutha Nature Foods! I would like to share feedback about your products."
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							asChild: true,
							variant: "outline",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
								to: "/contact",
								children: "Write Through Contact Form"
							})
						})]
					})
				]
			})]
		})
	})] });
}
export { FeedbackPage as component };
