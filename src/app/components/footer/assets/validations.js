import { z } from "zod";

export const validationHelpForm = z.object({
	email: z.string().email({ message: "zEmail" }).max(50, { message: "max50" }).min(1, { message: "default" }),
	subject: z
		.string()
		.trim()
		.max(50, {
			message: "max50",
		})
		.min(1, {
			message: "default",
		}),
	message: z
		.string()
		.trim()
		.max(500, {
			message: "max500",
		})
		.min(1, {
			message: "default",
		}),
});

export const validationNewsletterRegistration = z.object({
	email: z.string().email({ message: "zEmail" }).max(50, { message: "max50" }).min(1, { message: "default" }),
	policy: z.boolean({
		required_error: "policy",
	}),
});
