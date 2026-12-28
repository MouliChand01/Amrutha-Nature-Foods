import { o as getProductBySlug } from "./router-BNa6aVNW.js";
var comboBundles = [
	{
		id: "daily-glow-trio",
		name: "Daily Glow Trio",
		subtitle: "Tangy amla, ruby beetroot, and fragrant rose petal — loved for morning drinks and DIY routines.",
		tag: "Most Popular",
		packLabel: "3 × 100 g packs",
		priceINR: 560,
		compareAtINR: 610,
		productSlugs: [
			"amla-powder",
			"beetroot-powder",
			"rose-petal-powder"
		]
	},
	{
		id: "everyday-kitchen-pack",
		name: "Everyday Kitchen Pack",
		subtitle: "Curry leaf, tomato, garlic, and ginger powders — effortless Indian aroma and seasoning every day.",
		tag: "Kitchen Essential",
		packLabel: "4 × 100 g packs",
		priceINR: 650,
		compareAtINR: 715,
		productSlugs: [
			"curry-leaf-powder",
			"tomato-powder",
			"garlic-powder",
			"ginger-powder"
		]
	},
	{
		id: "colourful-drinks-duo",
		name: "Colourful Drinks Duo",
		subtitle: "Butterfly pea flower and zesty lemon — watch royal blue shift to bright violet in seconds.",
		tag: "Fun & Festive",
		packLabel: "50 g + 100 g packs",
		priceINR: 420,
		compareAtINR: 455,
		productSlugs: ["butterfly-pea-powder", "lemon-powder"]
	}
].map((bundle) => ({
	...bundle,
	items: bundle.productSlugs.map((slug) => getProductBySlug(slug)).filter((p) => Boolean(p))
}));
export { comboBundles as t };
