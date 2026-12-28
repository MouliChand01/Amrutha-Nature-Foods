import { f as TSS_SERVER_FUNCTION, t as createServerFn } from "./createServerFn-HPzZYfAo.js";
import { t as enquirySchema } from "./enquiry-vUTw12w3.js";
// node_modules/@tanstack/start-server-core/dist/esm/createServerRpc.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
// src/lib/enquiry.functions.ts?tss-serverfn-split
async function sendOwnerNotification(payload) {
	try {
		const mod = await import(
			/* @vite-ignore */
			"@lovable.dev/email-js"
);
		if (typeof mod?.notifyOwner === "function") {
			await mod.notifyOwner(payload);
			return true;
		}
	} catch {}
	const resendKey = process.env.RESEND_API_KEY;
	const ownerEmail = process.env.OWNER_EMAIL;
	const fromEmail = process.env.EMAIL_FROM || "Amrutha Nature Foods <noreply@amruthanaturefoods.com>";
	if (resendKey && ownerEmail) try {
		return (await fetch("https://api.resend.com/emails", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${resendKey}`,
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				from: fromEmail,
				to: [ownerEmail],
				subject: payload.subject,
				text: payload.text
			})
		})).ok;
	} catch {
		return false;
	}
	return false;
}
async function storeSubmission(data) {
	const referenceId = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `enq-${Date.now()}`;
	const supabaseUrl = process.env.SUPABASE_URL;
	const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
	if (supabaseUrl && supabaseServiceKey) try {
		if ((await fetch(`${supabaseUrl.replace(/\/+$/, "")}/rest/v1/contact_submissions`, {
			method: "POST",
			headers: {
				apikey: supabaseServiceKey,
				Authorization: `Bearer ${supabaseServiceKey}`,
				"Content-Type": "application/json",
				Prefer: "return=representation"
			},
			body: JSON.stringify({
				id: referenceId,
				name: data.name,
				phone: data.phone,
				email: data.email,
				product: data.product,
				message: data.message,
				source_path: "/contact"
			})
		})).ok) return {
			stored: true,
			referenceId
		};
	} catch {}
	return {
		stored: false,
		referenceId
	};
}
var submitEnquiry_createServerFn_handler = createServerRpc({
	id: "617707e00effff11fe2ad158ad24aa66c3e087d1885e1e35dc054328f3e2b494",
	name: "submitEnquiry",
	filename: "src/lib/enquiry.functions.ts"
}, (opts) => submitEnquiry.__executeServer(opts));
var submitEnquiry = createServerFn({ method: "POST" }).validator((raw) => enquirySchema.parse(raw)).handler(submitEnquiry_createServerFn_handler, async ({ data }) => {
	if (data.website && data.website.trim().length > 0) return {
		ok: true,
		message: "Thank you for reaching out. Our team will get back to you shortly."
	};
	const cleanEmail = data.email && data.email.trim().length > 0 ? data.email.trim() : null;
	const cleanProduct = data.product && data.product.trim().length > 0 ? data.product.trim() : null;
	const { stored, referenceId } = await storeSubmission({
		name: data.name.trim(),
		phone: data.phone.trim(),
		email: cleanEmail,
		product: cleanProduct,
		message: data.message.trim()
	});
	const emailed = await sendOwnerNotification({
		subject: `New Enquiry — ${data.name}${cleanProduct ? ` (${cleanProduct})` : ""}`,
		text: [
			`New enquiry received for Amrutha Nature Foods`,
			`Reference: ${referenceId}`,
			`Name: ${data.name}`,
			`Phone / WhatsApp: ${data.phone}`,
			`Email: ${cleanEmail ?? "Not provided"}`,
			`Product: ${cleanProduct ?? "General enquiry"}`,
			``,
			`Message:`,
			data.message
		].join("\n")
	});
	if (!stored && !emailed) console.info("[enquiry:preview]", {
		referenceId,
		name: data.name,
		phone: data.phone,
		email: cleanEmail,
		product: cleanProduct,
		message: data.message
	});
	return {
		ok: true,
		referenceId,
		stored,
		emailed,
		message: "Thank you for writing to Amrutha Nature Foods. Your enquiry has been received and our team will reach out soon."
	};
});
export { submitEnquiry_createServerFn_handler };
