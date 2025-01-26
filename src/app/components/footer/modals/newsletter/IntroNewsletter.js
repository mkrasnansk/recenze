"use client";
import { useI18n } from "@/locales/client";
import React from "react";

export const IntroNewsletter = () => {
	const t = useI18n();
	return (
		<div className="">
			<h1 className="text-3xl font-bold text-primary-900 mb-4">{t("newsletter.title")}</h1>
			<p className="text-lg text-primary-800 mb-4">{t("newsletter.greeting")}</p>
			<p className="text-secondary-700 mb-4">{t("newsletter.intro")} </p>
			<p className="text-secondary-700 mb-4">{t("newsletter.followUp")} </p>
			<p className="text-secondary-700">{t("newsletter.closing")}</p>
			<p className="text-secondary-700 font-semibold">{t("newsletter.signature")}</p>
		</div>
	);
};
