"use server";
import { validationHelpForm } from "@/app/components/footer/assets/validations";
import { addHelpMessageDb } from "../db/helpCenter/addMessage";

const reCallback = async (f, s) => {
	const data = Object.fromEntries(f);

	const p = s.safeParse({ ...data });

	if (p.success) {
		try {
			const res = await addHelpMessageDb(p.data);
			return res;
		} catch (error) {
			console.log(error, "ERR THEN CATCH");
			return { message: "error", status: 502 };
		}
	} else {
		console.log(p.error.issues, "INVALID");
		return {
			message: "err.invalid",
			issues: p.error.issues,
		};
	}
};

export const helpActions = async (prevState, formData) => {
	return reCallback(formData, validationHelpForm);
};
