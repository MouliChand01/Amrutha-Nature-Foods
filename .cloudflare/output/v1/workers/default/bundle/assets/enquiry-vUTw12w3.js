import { n as stringType, t as objectType } from "./types-sue47Ed-.js";
// src/lib/enquiry.ts
var enquirySchema = objectType({
	name: stringType().trim().min(2, "Please enter your full name.").max(120, "Name must be under 120 characters."),
	phone: stringType().trim().min(7, "Please enter a valid phone or WhatsApp number.").max(20, "Phone number looks too long.").regex(/^[+\d\s()-]{7,20}$/, "Please enter digits only (optional + and spaces)."),
	email: stringType().trim().max(160, "Email must be under 160 characters.").refine((val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), "Please enter a valid email address or leave it blank.").optional().default(""),
	product: stringType().trim().max(120).optional().default(""),
	message: stringType().trim().min(5, "Please share a short message or enquiry.").max(2e3, "Message must be under 2,000 characters."),
	website: stringType().max(200).optional().default("")
});
export { enquirySchema as t };
