import { C as Sparkles, M as Leaf, a as getFeaturedProducts, f as BotanicalCorner, g as Button, h as Reveal, i as WhatsAppButton, l as products, m as BotanicalLeafBranch, p as BotanicalDivider, r as FaqSection, ut as Link, x as siteConfig } from "./router-BNa6aVNW.js";
import { t as ArrowRight } from "./arrow-right-8wuGozvu.js";
import { n as stringType } from "./types-sue47Ed-.js";
import { a as CircleCheck, n as ComparisonSection, o as ChevronDown, r as HowToOrderSection, t as ComboBundlesSection } from "./high-priority-sections-DSsJtm1P.js";
import { t as ShieldCheck } from "./shield-check-C8KB1neM.js";
import { t as Sun } from "./sun-CVFlibCE.js";
import { n as testimonials, t as Testimonials } from "./testimonials-kPAdMUwa.js";
import { t as Badge } from "./badge-DLH3KAfz.js";
import { t as ProductCard } from "./product-card-DhM-pwvO.js";
import { t as ProductImage } from "./product-image-DvecvkqE.js";
import { a as __toESM, n as require_react, t as require_jsx_runtime } from "./jsx-runtime-D-Mh6w1I.js";
// src/components/site/newsletter-strip.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var emailSchema = stringType().trim().email("Please enter a valid email address.");
var STORAGE_KEY = "amrutha-newsletter-subscribers-v1";
function NewsletterStrip() {
	const [email, setEmail] = import_react.useState("");
	const [error, setError] = import_react.useState(null);
	const [subscribed, setSubscribed] = import_react.useState(false);
	function handleSubmit(e) {
		e.preventDefault();
		const parsed = emailSchema.safeParse(email);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Please enter a valid email address.");
			return;
		}
		const clean = parsed.data.toLowerCase();
		try {
			const raw = window.localStorage.getItem(STORAGE_KEY);
			const list = raw ? JSON.parse(raw) : [];
			if (!list.includes(clean)) {
				list.push(clean);
				window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
			}
		} catch {}
		setError(null);
		setEmail("");
		setSubscribed(true);
	}
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "relative z-10 mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8",
		children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "border-t border-cream/18 pt-8",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
					className: "font-serif text-2xl sm:text-[1.75rem] font-medium tracking-tight text-cream whitespace-nowrap shrink-0",
					children: "Sign Up To Get Updates"
				}), subscribed ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					role: "status",
					className: "flex flex-1 items-center gap-2.5 rounded-full border border-golden/45 bg-golden/15 px-5 py-3 text-sm text-cream lg:max-w-2xl",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, {
						className: "h-4 w-4 shrink-0 text-golden",
						"aria-hidden": "true"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Thank you! You're subscribed for seasonal launches and recipe ideas." })]
				}) : /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleSubmit,
					noValidate: true,
					className: "flex w-full flex-col gap-3 sm:flex-row sm:items-center lg:max-w-3xl",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex-1",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								htmlFor: "newsletter-email",
								className: "sr-only",
								children: "Email address"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("input", {
								id: "newsletter-email",
								type: "email",
								placeholder: "Enter Your Email Address...",
								autoComplete: "email",
								value: email,
								onChange: (e) => {
									setEmail(e.target.value);
									if (error) setError(null);
								},
								"aria-invalid": Boolean(error),
								className: "h-12 w-full rounded-full border border-cream/22 bg-white/10 px-6 text-sm text-cream placeholder:text-cream/62 backdrop-blur-xs transition-colors focus:border-golden focus:outline-none focus:ring-2 focus:ring-golden/35"
							}),
							error && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-1.5 pl-4 text-xs text-golden",
								children: error
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						type: "submit",
						variant: "gold",
						size: "lg",
						className: "h-12 shrink-0 px-8 font-semibold text-deep-green sm:self-start",
						children: "Subscribe"
					})]
				})]
			})
		})
	});
}
// src/routes/index.tsx?tsr-split=component
var pillars = [
	{
		icon: Leaf,
		title: "Single-Ingredient Purity",
		body: "Every pouch holds just one real fruit, vegetable, leaf, flower, or root—nothing hidden, nothing diluted."
	},
	{
		icon: Sun,
		title: "Gentle Dehydration",
		body: "Slow, careful drying protects natural colour, delicate aroma, and authentic kitchen flavour."
	},
	{
		icon: ShieldCheck,
		title: "Zero Artificial Additives",
		body: "Made without added sugar, salt, synthetic dyes, artificial flavourings, or chemical preservatives."
	},
	{
		icon: Sparkles,
		title: "Small-Batch Freshness",
		body: "Packed thoughtfully in clean, small batches so every jar arrives aromatic and ready for your recipes."
	}
];
function HomePage() {
	const featured = getFeaturedProducts();
	const showcaseSlice = [
		products[3],
		products[2],
		products[4]
	].filter((p) => Boolean(p));
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
			className: "relative flex min-h-[560px] sm:min-h-[100svh] w-full items-center overflow-hidden bg-deep-green text-cream",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("video", {
					autoPlay: true,
					muted: true,
					loop: true,
					playsInline: true,
					preload: "auto",
					"aria-hidden": "true",
					className: "absolute inset-0 h-full w-full object-cover object-[78%_center] md:object-center",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("source", {
						src: siteConfig.heroVideo.url,
						type: "video/mp4"
					})
				}, siteConfig.heroVideo.url),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					"aria-hidden": "true",
					className: "absolute inset-0 bg-gradient-to-b from-deep-green/82 via-deep-green/70 to-deep-green/88 md:bg-gradient-to-r md:from-deep-green/88 md:via-deep-green/58 md:to-deep-green/18"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					"aria-hidden": "true",
					className: "hidden md:block absolute inset-0 bg-gradient-to-b from-deep-green/55 via-transparent to-deep-green/68"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8 pt-28 pb-16 sm:pt-28 sm:pb-24",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "max-w-xl lg:max-w-[36rem] text-left",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(Badge, {
								variant: "light",
								className: "mb-4 sm:mb-6 px-3.5 py-1 sm:px-4 sm:py-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.2em]",
								children: "Rooted in Indian Tradition"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
								className: "font-serif text-[2.4rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-medium leading-[1.08] tracking-tight text-cream",
								children: "Nature's Goodness, in Every Spoon"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-4 sm:mt-6 max-w-lg text-sm sm:text-base lg:text-lg leading-relaxed text-cream/90",
								children: "Single-ingredient fruit, vegetable, leaf, herbal, flower and root powders, gently dehydrated in small batches to add colour and flavour to your food and drinks."
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mt-6 sm:mt-9 flex flex-row flex-wrap items-center justify-start gap-2.5 sm:gap-3.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									asChild: true,
									variant: "gold",
									className: "h-11 px-4 text-xs sm:h-12 sm:px-7 sm:text-base",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
										to: "/products",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Explore Our Products" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, {
											className: "h-3.5 w-3.5 sm:h-4 sm:w-4",
											"aria-hidden": "true"
										})]
									})
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									asChild: true,
									variant: "outlineLight",
									className: "h-11 px-4 text-xs sm:h-12 sm:px-7 sm:text-base",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
										to: "/about",
										children: "Discover Our Story"
									})
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
					href: "#welcome",
					"aria-label": "Scroll to welcome section",
					className: "scroll-indicator-pulse hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1 text-cream/80 hover:text-golden transition-colors",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[10px] font-semibold uppercase tracking-[0.24em]",
						children: "Scroll"
					}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronDown, {
						className: "h-5 w-5",
						"aria-hidden": "true"
					})]
				})
			]
		}),
		/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
			id: "welcome",
			className: "relative overflow-hidden bg-cream surface-editorial py-20 sm:py-24",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx(BotanicalCorner, { className: "absolute -left-6 top-6 h-40 w-40 opacity-70 hidden md:block" }),
				/* @__PURE__ */ import_jsx_runtime.jsx(BotanicalCorner, { className: "absolute -right-6 bottom-6 h-40 w-40 rotate-180 opacity-70 hidden md:block" }),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Reveal, {
						className: "mx-auto max-w-3xl text-center",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs font-semibold uppercase tracking-[0.26em] text-golden-dark",
								children: "Welcome to Amrutha Nature Foods"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "mt-3 font-serif text-4xl sm:text-5xl font-medium text-forest leading-tight",
								children: "Simple Ingredients, Honoured with Care"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(BotanicalDivider, {}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-base sm:text-lg leading-relaxed text-ink-muted",
								children: "From vibrant ruby beetroot and royal-blue butterfly pea petals to aromatic South Indian curry leaves and tangy amla, our pantry brings real whole-food powders straight from seasonal harvests to your home—without shortcuts or artificial fillers."
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4",
						children: pillars.map((pillar, i) => {
							const Icon = pillar.icon;
							return /* @__PURE__ */ import_jsx_runtime.jsx(Reveal, {
								delayMs: i * 70,
								children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "h-full rounded-[var(--radius-lg)] border border-border-soft bg-white p-6 shadow-botanical card-lift",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/8 text-forest",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(Icon, {
												className: "h-5 w-5",
												"aria-hidden": "true"
											})
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
											className: "mt-4 font-serif text-2xl font-semibold text-forest",
											children: pillar.title
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "mt-2 text-sm leading-relaxed text-ink-muted",
											children: pillar.body
										})
									]
								})
							}, pillar.title);
						})
					})]
				})
			]
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("section", {
			className: "bg-white py-20 sm:py-24 border-y border-border-soft/70",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Reveal, {
					className: "flex flex-col items-start justify-between gap-6 md:flex-row md:items-end",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-semibold uppercase tracking-[0.26em] text-golden-dark",
							children: "Our Collection"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "mt-2 font-serif text-4xl sm:text-5xl font-medium text-forest",
							children: "Featured Natural Powders"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-2.5 max-w-xl text-base text-ink-muted",
							children: "Choose a pack size and order directly on WhatsApp, or explore each ingredient's story and preparation guide."
						})
					] }), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						asChild: true,
						variant: "outline",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
							to: "/products",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
								"View All ",
								products.length,
								" Products"
							] }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							})]
						})
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3",
					children: featured.map((product, i) => /* @__PURE__ */ import_jsx_runtime.jsx(Reveal, {
						delayMs: i % 3 * 80,
						children: /* @__PURE__ */ import_jsx_runtime.jsx(ProductCard, {
							product,
							compact: true
						})
					}, product.slug))
				})]
			})
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx(ComboBundlesSection, {}),
		/* @__PURE__ */ import_jsx_runtime.jsx(HowToOrderSection, {}),
		/* @__PURE__ */ import_jsx_runtime.jsx(ComparisonSection, {}),
		/* @__PURE__ */ import_jsx_runtime.jsx("section", {
			className: "relative overflow-hidden surface-deep-botanical py-20 sm:py-24 text-cream",
			children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-1 items-center gap-12 lg:grid-cols-12",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Reveal, {
						className: "lg:col-span-6 space-y-5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs font-semibold uppercase tracking-[0.26em] text-golden",
								children: "Nature's Power"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-serif text-4xl sm:text-5xl font-medium leading-[1.1] text-cream",
								children: "The Power of Nature in Every Ingredient"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-base leading-relaxed text-cream/84 max-w-xl",
								children: "Every colour in our collection comes straight from nature—never a bottle of dye. Explore where our fruits, vegetables, leaves, flowers, and roots come from and the gentle drying methods that keep their natural aroma alive."
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex flex-wrap gap-2 pt-2",
								children: [
									"Sun-Ripened Fruits",
									"Shade-Dried Leaves",
									"Hand-Picked Petals",
									"Aromatic Roots"
								].map((chip) => /* @__PURE__ */ import_jsx_runtime.jsx(Badge, {
									variant: "light",
									children: chip
								}, chip))
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "pt-4",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									asChild: true,
									variant: "gold",
									size: "lg",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
										to: "/natures-power",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Explore Nature's Power" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, {
											className: "h-4 w-4",
											"aria-hidden": "true"
										})]
									})
								})
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsx(Reveal, {
						className: "lg:col-span-6",
						delayMs: 120,
						children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-3 gap-3 sm:gap-4",
							children: showcaseSlice.map((item, idx) => /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
								to: "/products/$slug",
								params: { slug: item.slug },
								className: `group overflow-hidden rounded-[var(--radius-lg)] border border-cream/20 shadow-botanical-lg ${idx === 1 ? "translate-y-4 sm:translate-y-6" : ""}`,
								children: /* @__PURE__ */ import_jsx_runtime.jsx(ProductImage, {
									asset: item.image,
									imgClassName: "group-hover:scale-105"
								})
							}, item.slug))
						})
					})]
				})
			})
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("section", {
			className: "bg-cream surface-editorial py-20 sm:py-24",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs(Reveal, {
						className: "mx-auto max-w-2xl text-center",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs font-semibold uppercase tracking-[0.26em] text-golden-dark",
								children: "Customer Feedback"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "mt-2 font-serif text-4xl sm:text-5xl font-medium text-forest",
								children: "Loved in Everyday Indian Kitchens"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(BotanicalDivider, {})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(Testimonials, {
						items: testimonials.slice(0, 3),
						className: "mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mt-10 text-center",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							asChild: true,
							variant: "outline",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
								to: "/feedback",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Read More Feedback" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								})]
							})
						})
					})
				]
			})
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx(FaqSection, {}),
		/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
			className: "relative overflow-hidden surface-order-band pt-16 pb-10 sm:pt-20 sm:pb-12 text-cream",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx(BotanicalLeafBranch, { className: "pointer-events-none absolute -left-8 -top-6 h-[290px] w-[160px] sm:-left-6 sm:h-[340px] sm:w-[190px] text-golden/35" }),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs(Reveal, { children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-medium tracking-tight text-cream leading-[1.1]",
							children: "Bring nature's goodness home"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-cream/85",
							children: "Message us on WhatsApp to place your order, or send us an enquiry and we will get back to you."
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(WhatsAppButton, {
								label: "Order via WhatsApp",
								variant: "gold",
								size: "lg",
								className: "w-full sm:w-auto"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								asChild: true,
								variant: "outlineLight",
								size: "lg",
								className: "w-full sm:w-auto border-cream/35 bg-transparent hover:bg-cream hover:text-deep-green",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
									to: "/contact",
									children: "Send an Enquiry"
								})
							})]
						})
					] })
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(NewsletterStrip, {})
			]
		})
	] });
}
export { HomePage as component };
