import { x as siteConfig } from "./router-BNa6aVNW.js";
import { t as PageHero } from "./page-hero-C_TfpFUi.js";
import { t as require_jsx_runtime } from "./jsx-runtime-D-Mh6w1I.js";
// src/routes/privacy.tsx?tsr-split=component
var import_jsx_runtime = require_jsx_runtime();
function PrivacyPage() {
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(PageHero, {
		eyebrow: "Legal",
		title: "Privacy Policy",
		subtitle: "Last updated: December 2026"
	}), /* @__PURE__ */ import_jsx_runtime.jsx("article", {
		className: "bg-cream py-16 sm:py-20",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8 rounded-[var(--radius-lg)] border border-border-soft bg-white p-8 sm:p-12 shadow-botanical text-sm sm:text-base leading-relaxed text-ink",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "font-serif text-3xl font-medium text-forest",
						children: "1. Information We Collect"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-ink-muted",
						children: "When you submit our contact enquiry form, we collect the details you voluntarily provide: your name, phone or WhatsApp number, optional email address, product of interest, and message. We do not require account sign-ups or store payment card details on this website."
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "font-serif text-3xl font-medium text-forest",
						children: "2. How We Use Your Details"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-ink-muted",
						children: "Your enquiry information is used solely to reply to your questions, share product availability, or coordinate orders you request. We never sell, rent, or trade personal information to third parties."
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "font-serif text-3xl font-medium text-forest",
						children: "3. Storage & Access Control"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-ink-muted",
						children: [
							"Submitted enquiries are stored securely in our backend database with access strictly restricted to the ",
							siteConfig.name,
							" team. Public visitors cannot view or read any submitted enquiry records."
						]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "font-serif text-3xl font-medium text-forest",
						children: "4. External Links & WhatsApp"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-ink-muted",
						children: "Buttons linking to WhatsApp or social media platforms open external services governed by their own privacy policies."
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "font-serif text-3xl font-medium text-forest",
						children: "5. Contact for Privacy Questions"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-ink-muted",
						children: [
							"To request deletion of your enquiry details or ask a question about this policy, please write to",
							" ",
							/* @__PURE__ */ import_jsx_runtime.jsx("a", {
								href: `mailto:${siteConfig.email}`,
								className: "text-forest font-medium underline",
								children: siteConfig.email
							}),
							"."
						]
					})]
				})
			]
		})
	})] });
}
export { PrivacyPage as component };
