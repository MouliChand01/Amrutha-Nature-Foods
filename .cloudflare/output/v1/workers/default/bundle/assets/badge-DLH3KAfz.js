import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-D-Mh6w1I.js";
import { _ as cn, y as cva } from "./router-BNa6aVNW.js";
require_react();
var import_jsx_runtime = require_jsx_runtime();
var badgeVariants = cva("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide transition-colors", {
	variants: { variant: {
		default: "bg-forest/10 text-forest border border-forest/15",
		gold: "bg-golden/20 text-deep-green border border-golden/45",
		outline: "border border-border text-ink-muted bg-white/80",
		light: "bg-cream/15 text-cream border border-cream/30 backdrop-blur-sm"
	} },
	defaultVariants: { variant: "default" }
});
function Badge({ className, variant, ...props }) {
	return /* @__PURE__ */ import_jsx_runtime.jsx("span", {
		className: cn(badgeVariants({ variant }), className),
		...props
	});
}
export { Badge as t };
