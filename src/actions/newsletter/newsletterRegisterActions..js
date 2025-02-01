"use server";
import { validationPreRegistration } from "@/app/components/competition/assets/validations";
import { addNewsletterReg } from "../db/inserts/newsletterRegistered";
import { getScopedI18n } from "@/locales/server";
import { templates } from "@/templates";
import { sendingTemplate } from "../mailer/sendingTemplate";

const reCallback = async (f, s) => {
	const data = Object.fromEntries(f);
	const t = await getScopedI18n("admin.templates");

	const template = templates.find((t) => t.name === "registrationNewsLetterTemplate");

	const mutateData = {
		email: data.email,
		...(!!data.policy && { policy: true }),
	};

	const p = s.safeParse({ ...mutateData });

	if (p.success) {
		try {
			const res = await addNewsletterReg(mutateData);
			if (res.message === "save") {
				const emailSended = await sendingTemplate({
					recipients: mutateData.email,
					subject: t(`${template.subject}`),
					template: template?.template,
				});
			}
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
