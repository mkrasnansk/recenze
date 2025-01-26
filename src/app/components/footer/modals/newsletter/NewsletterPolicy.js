"use client";
import { useI18n } from "@/locales/client";
import React from "react";

export const NewsletterPolicy = () => {
	const t = useI18n();
	return (
		<div className="p-6 bg-white rounded-lg shadow-md text-balance">
			<h1 className="text-3xl font-bold text-primary-900 mb-4">{t("newsletter.policy.title")}</h1>
			<p className="text-lg text-primary-800 mb-4">{t("newsletter.policy.greeting")}</p>
			<p className="text-secondary-700 mb-4">{t("newsletter.policy.intro")}</p>
			<p className="text-secondary-700 mb-4">{t("newsletter.policy.consent")}</p>
			<p className="text-secondary-700 mb-4">{t("newsletter.policy.contact")}</p>
			<p className="text-secondary-700">{t("newsletter.policy.signature")}</p>
		</div>
	);
};
