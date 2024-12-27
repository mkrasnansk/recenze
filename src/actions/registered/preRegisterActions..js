"use server";
import { validationPreRegistration } from "@/app/components/competition/assets/validations";
import { preRegisterCompetition } from "../db/inserts/preRegisterCompetition";

const reCallback = async (f, s) => {
	const data = Object.fromEntries(f);

	const mutateData = {
		email: data.email,
		...(!!data.policy && { policy: true }),
	};

	const p = s.safeParse({ ...mutateData });

	if (p.success) {
		try {
			const res = await preRegisterCompetition(mutateData);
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

export const preRegisterActions = async (prevState, formData) => {
	return reCallback(formData, validationPreRegistration);
};
