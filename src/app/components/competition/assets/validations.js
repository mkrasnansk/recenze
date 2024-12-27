import { z } from "zod";

export const validationPreRegistration = z.object({
	email: z.string().email({ message: "zEmail" }).max(50, { message: "max50" }).min(1, { message: "default" }),
	policy: z.boolean({
		required_error: "policy",
	}),
});
