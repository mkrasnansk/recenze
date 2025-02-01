"use server";
import { validationPreRegistration } from "@/app/components/competition/assets/validations";
import { preRegisterCompetition } from "../db/inserts/preRegisterCompetition";
import { templates } from "@/templates";
import { getScopedI18n } from "@/locales/server";
import { sendingTemplate } from "../mailer/sendingTemplate";

const reCallback = async (f, s) => {
	const t = await getScopedI18n("admin.templates");

	const template = templates.find((t) => t.name === "preRegistrationTemplate");
	const data = Object.fromEntries(f);
	// return { status: 200, message: "save" };
	const mutateData = {
		email: data.email,
		...(!!data.policy && { policy: true }),
	};

	const p = s.safeParse({ ...mutateData });

	if (p.success) {
		try {
			const res = await preRegisterCompetition(mutateData);

			if (res.message === "save") {
				const emailSended = await sendingTemplate({
					recipients: mutateData.email,
					subject: t(`${template.subject}`),
					template: template?.template,
				});
				console.log(emailSended, "ressa email ----------------------");
			}

			return res;
		} catch (error) {
			console.log(error, "ERR THEN CATCH");
			return error;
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
