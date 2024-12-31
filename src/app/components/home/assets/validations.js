import { z } from "zod";

export const validationAddReview = z.object({
	productTitle: z
		.string()
		.trim()
		.max(50, {
			message: "max50",
		})
		.min(1, {
			message: "default",
		}),
	subtitle: z.string().trim().min(1, {
		message: "default",
	}),
	base64: z.string().trim().optional(),
	policy: z.boolean({
		required_error: "policy",
		// invalid_type_error: "Policy must be a boolean",
	}),
	urlLink: z
		.string()
		.refine((value) => value === "" || /^(https?):\/\/(?=.*\.[a-z]{2,})[^\s$.?#].[^\s]*$/i.test(value), {
			message: "url",
		})
		.optional(),
});

export const validationEditReview = z.object({
	subtitle: z.string().trim().min(1, {
		message: "default",
	}),
	urlLink: z
		.string()
		.refine((value) => value === "" || /^(https?):\/\/(?=.*\.[a-z]{2,})[^\s$.?#].[^\s]*$/i.test(value), {
			message: "url",
		})
		.optional(),
});
