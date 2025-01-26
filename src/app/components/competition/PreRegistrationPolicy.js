"use client";
import { useI18n } from "@/locales/client";
import React from "react";

export const PreRegistrationPolicy = () => {
	const t = useI18n();
	return (
		<div className="p-6 bg-white rounded-lg shadow-md text-balance">
			<h1 className="text-3xl font-bold text-primary-900 mb-4">{t("preregistration.policy.title")}</h1>
			<p className="text-lg text-primary-800 mb-4">{t("preregistration.policy.greeting")}</p>
			<p className="text-secondary-700 mb-4">{t("preregistration.policy.intro")}</p>
			<p className="text-secondary-700 mb-4">{t("preregistration.policy.consent")}</p>
			<p className="text-secondary-700 mb-4">{t("preregistration.policy.contact")}</p>
			<p className="text-secondary-700 ">{t("preregistration.policy.closing")}</p>
			<p className="text-secondary-700">{t("preregistration.policy.signature")}</p>
		</div>
	);
};
