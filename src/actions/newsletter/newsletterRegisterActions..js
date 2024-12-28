"use server";
import { validationPreRegistration } from "@/app/components/competition/assets/validations";
import { addNewsletterReg } from "../db/inserts/newsletterRegistered";

const reCallback = async (f, s) => {
	const data = Object.fromEntries(f);

	const mutateData = {
		email: data.email,
		...(!!data.policy && { policy: true }),
	};

	const p = s.safeParse({ ...mutateData });

	if (p.success) {
		try {
			const res = await addNewsletterReg(mutateData);
			return res;
		} catch (error) {
			console.log(error, "ERR THEN CATCH");
		}
	} else {
		console.log(p.error.issues, "INVALID");
		return {
			message: "err.invalid",
			issues: p.error.issues,
		};
	}
};

export const newsletterRegisterActions = async (prevState, formData) => {
	return reCallback(formData, validationPreRegistration);
};
