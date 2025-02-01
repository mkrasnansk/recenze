"use server";
import { validationHelpForm } from "@/app/components/footer/assets/validations";
import { addHelpMessageDb } from "../db/helpCenter/addMessage";
import { sendingTemplate } from "../mailer/sendingTemplate";
import { templates } from "@/templates";
import { getScopedI18n } from "@/locales/server";

const reCallback = async (f, s) => {
	const data = Object.fromEntries(f);
	const t = await getScopedI18n("admin.templates");
	console.log(data, "data");
	const template = templates.find((t) => t.name === "helpDeskTemplate");

	const p = s.safeParse({ ...data });

	if (p.success) {
		try {
			const res = await addHelpMessageDb(p.data);
			if (res.message === "save") {
				const emailSended = await sendingTemplate({
					recipients: data.email,
					subject: t(`${template.subject}`),
					template: template?.template,
				});
				console.log(emailSended, "ressa email ----------------------");
			}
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
