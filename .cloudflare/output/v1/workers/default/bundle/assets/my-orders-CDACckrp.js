import { A as LogOut, D as MessageCircle, E as Package, L as createLucideIcon, b as buildWhatsAppBagUrl, d as useAuth, g as Button, j as LogIn, u as useOrderBag, ut as Link, v as formatINR, w as ShoppingBag } from "./router-BNa6aVNW.js";
import { t as PageHero } from "./page-hero-C_TfpFUi.js";
import { t as Badge } from "./badge-DLH3KAfz.js";
import { t as require_jsx_runtime } from "./jsx-runtime-D-Mh6w1I.js";
/**
* @license lucide-react v0.475.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var RotateCcw = createLucideIcon("RotateCcw", [["path", {
	d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
	key: "1357e3"
}], ["path", {
	d: "M3 3v5h5",
	key: "1xhq8a"
}]]);
// src/routes/my-orders.tsx?tsr-split=component
var import_jsx_runtime = require_jsx_runtime();
function formatOrderDate(iso) {
	try {
		return new Intl.DateTimeFormat("en-IN", {
			day: "numeric",
			month: "short",
			year: "numeric",
			hour: "numeric",
			minute: "2-digit"
		}).format(new Date(iso));
	} catch {
		return iso;
	}
}
function MyOrdersPage() {
	const { user, orders, setSignInOpen, signOut } = useAuth();
	const { addItem, setIsOpen } = useOrderBag();
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(PageHero, {
		eyebrow: "Account",
		title: "My Orders",
		subtitle: "Track your WhatsApp orders saved on this device and reorder your favourite powders in one tap."
	}), /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		className: "bg-cream surface-editorial py-12 sm:py-16",
		children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "mx-auto max-w-5xl px-4 sm:px-6 lg:px-8",
			children: !user ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-[var(--radius-lg)] border border-border-soft bg-white p-10 text-center shadow-botanical",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-forest/8 text-forest",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Package, {
							className: "h-6 w-6",
							"aria-hidden": "true"
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "mt-4 font-serif text-3xl font-medium text-forest",
						children: "Sign in to view your orders"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mx-auto mt-2 max-w-md text-sm text-ink-muted",
						children: "Once signed in, every order you send through the WhatsApp Order Bag is saved here for quick reordering."
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
						type: "button",
						variant: "gold",
						size: "lg",
						className: "mt-6",
						onClick: () => setSignInOpen(true),
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(LogIn, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Sign In" })]
					})
				]
			}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-[var(--radius-lg)] border border-border-soft bg-white p-5 sm:p-6 shadow-botanical",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-semibold uppercase tracking-[0.2em] text-golden-dark",
							children: "Signed In"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
							className: "mt-1 font-serif text-2xl sm:text-3xl font-medium text-forest",
							children: ["Namaste, ", user.name]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-ink-muted",
							children: user.contact
						})
					] }), /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
						type: "button",
						variant: "outline",
						size: "sm",
						onClick: signOut,
						className: "self-start sm:self-center",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(LogOut, {
							className: "h-3.5 w-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Sign Out" })]
					})]
				}), orders.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-[var(--radius-lg)] border border-border-soft bg-white p-10 text-center shadow-botanical",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-forest/8 text-forest",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(ShoppingBag, {
								className: "h-6 w-6",
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "mt-4 font-serif text-3xl font-medium text-forest",
							children: "No orders yet"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "mx-auto mt-2 max-w-md text-sm text-ink-muted",
							children: [
								"Add powders or combos to your Order Bag and click",
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Send Order on WhatsApp" }),
								"—your order will appear right here."
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mt-6 flex flex-wrap justify-center gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								asChild: true,
								variant: "gold",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
									to: "/products",
									children: "Browse Products"
								})
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								asChild: true,
								variant: "outline",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
									to: "/combos",
									children: "View Combos"
								})
							})]
						})
					]
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "space-y-5",
					children: orders.map((order) => {
						const whatsappUrl = buildWhatsAppBagUrl(order.items.map((i) => ({
							name: i.name,
							packLabel: i.packLabel,
							quantity: i.quantity,
							unitPriceINR: i.unitPriceINR
						})), order.subtotalINR);
						return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
							className: "rounded-[var(--radius-lg)] border border-border-soft bg-white p-5 sm:p-6 shadow-botanical",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-wrap items-center justify-between gap-3 border-b border-border-soft/75 pb-4",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-sm font-semibold text-forest",
										children: ["Order #", order.id]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-ink-muted",
										children: formatOrderDate(order.createdAt)
									})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Badge, {
											variant: "gold",
											children: order.status
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-lg font-semibold text-ink",
											children: formatINR(order.subtotalINR)
										})]
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("ul", {
									className: "mt-4 divide-y divide-border-soft/60",
									children: order.items.map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs("li", {
										className: "flex items-center gap-3 py-3 first:pt-0 last:pb-0",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("img", {
												src: item.imageUrl,
												alt: item.imageAlt,
												className: "h-12 w-12 shrink-0 rounded-lg object-cover object-[50%_72%] border border-border-soft/70"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "min-w-0 flex-1",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Link, {
													to: item.href,
													className: "font-serif text-lg font-semibold text-forest hover:underline truncate block",
													children: item.name
												}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
													className: "text-xs text-ink-muted",
													children: [
														item.packLabel,
														" × ",
														item.quantity
													]
												})]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-sm font-medium text-ink shrink-0",
												children: formatINR(item.unitPriceINR * item.quantity)
											})
										]
									}, `${order.id}-${item.id}`))
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "mt-5 flex flex-wrap gap-2.5 border-t border-border-soft/75 pt-4",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
										type: "button",
										variant: "gold",
										size: "sm",
										onClick: () => {
											for (const item of order.items) addItem({
												id: item.id,
												name: item.name,
												packLabel: item.packLabel,
												unitPriceINR: item.unitPriceINR,
												imageUrl: item.imageUrl,
												imageAlt: item.imageAlt,
												href: item.href
											}, item.quantity, false);
											setIsOpen(true);
										},
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Reorder to Bag" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
										asChild: true,
										variant: "outline",
										size: "sm",
										children: /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
											href: whatsappUrl,
											target: "_blank",
											rel: "noopener noreferrer",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageCircle, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Re-send on WhatsApp" })]
										})
									})]
								})
							]
						}, order.id);
					})
				})]
			})
		})
	})] });
}
export { MyOrdersPage as component };
