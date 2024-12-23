"use client";
import { useI18n } from "@/locales/client";
import React from "react";

export const Terms = () => {
	const t = useI18n();

	return (
		<div className="p-4 text-balance ">
			<header>
				<h1 className="text-xl font-semibold">{t("rules.terms.title")}</h1>
			</header>

			<main className="flex flex-col gap-6 mt-6">
				<section>
					<h2 className="text-lg font-semibold">{t("rules.terms.sections.section1.title")}</h2>
					<p>{t("rules.terms.sections.section1.text")}</p>
				</section>
				<section>
					<h2 className="text-lg font-semibold">{t("rules.terms.sections.section2.title")}</h2>
					<p>{t("rules.terms.sections.section2.text")}</p>
				</section>
				<section>
					<h2 className="text-lg font-semibold">{t("rules.terms.sections.section3.title")}</h2>
					<p>{t("rules.terms.sections.section3.text")}</p>
				</section>
				<section>
					<h2 className="text-lg font-semibold">{t("rules.terms.sections.section4.title")}</h2>
					<p>{t("rules.terms.sections.section4.text")}</p>
				</section>
				<section>
					<h2 className="text-lg font-semibold">{t("rules.terms.sections.section5.title")}</h2>
					<p>{t("rules.terms.sections.section5.text")}</p>
				</section>
				<section>
					<h2 className="text-lg font-semibold">{t("rules.terms.sections.section6.title")}</h2>
					<p>{t("rules.terms.sections.section6.text")}</p>
				</section>
				<section>
					<h2 className="text-lg font-semibold">{t("rules.terms.sections.section7.title")}</h2>
					<p>{t("rules.terms.sections.section7.text")}</p>
				</section>
				<section>
					<h2 className="text-lg font-semibold">{t("rules.terms.sections.section8.title")}</h2>
					<p>{t("rules.terms.sections.section8.text")}</p>
				</section>
				<section>
					<h2 className="text-lg font-semibold">{t("rules.terms.sections.section9.title")}</h2>
					<p>{t("rules.terms.sections.section9.text")}</p>
				</section>
			</main>
		</div>
	);
};
