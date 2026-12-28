import { _ as cn } from "./router-BNa6aVNW.js";
import { t as require_jsx_runtime } from "./jsx-runtime-D-Mh6w1I.js";
// src/components/site/product-image.tsx
var import_jsx_runtime = require_jsx_runtime();
function ProductImage({ asset, className, imgClassName, priority = false }) {
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: cn("relative overflow-hidden bg-cream-soft aspect-square", className),
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("picture", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("source", {
			srcSet: asset.url,
			type: "image/webp"
		}), /* @__PURE__ */ import_jsx_runtime.jsx("img", {
			src: asset.fallbackUrl ?? asset.url,
			alt: asset.alt,
			width: asset.width,
			height: asset.height,
			loading: priority ? "eager" : "lazy",
			decoding: priority ? "sync" : "async",
			className: cn("h-full w-full object-cover transition-transform duration-500 ease-out", imgClassName)
		})] })
	});
}
export { ProductImage as t };
