"use client";
import { useI18n } from "@/locales/client";
import { Button } from "@headlessui/react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import React from "react";

export const NewsLetterCancel = ({ mail }) => {
	const { data: session, status } = useSession();
	const router = useRouter();
	const t = useI18n();

	const cancelNewsletter = async () => {
		const response = await fetch("/api/cancelNewsletter", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ email: session.user.email }),
		});
		const data = await response.json();
		if (data.status === 200) {
			router.push("/");
		}
	};

	if (status === "unauthenticated") {
		return (
			<div className="flex flex-col gap-2 p-4 min-h-[300px] items-center justify-center">
				<div>{t("cancel.newsletter.error")}</div>
				<div>{t("cancel.newsletter.errorHelpLogin")}</div>
				<Button className="bg-secondary-600 text-secondary-100 px-2.5 py-1.5 rounded-sm" onClick={() => signIn()}>
					{t("login.button")}
				</Button>
			</div>
		);
	}
	if (session.user.email !== mail) {
		return (
			<div className="flex flex-col gap-2 p-4 min-h-[300px] items-center justify-center">
				<div>{t("cancel.newsletter.error")}</div>
				<div>{t("cancel.newsletter.errorHelpLogin")}</div>
				<Button className="bg-secondary-600 text-secondary-100 px-2.5 py-1.5 rounded-sm" onClick={() => signIn()}>
					{t("login.button")}
				</Button>
			</div>
		);
	}
	return (
		<div className="flex flex-col gap-2 p-4 min-h-[300px] items-center justify-center">
			<div>{t("cancel.newsletter.title")}</div>
			<div>{t("cancel.newsletter.text")}</div>
			<Button
				className="bg-secondary-600 text-secondary-100 px-2.5 py-1.5 rounded-sm"
				onClick={() => cancelNewsletter()}
			>
				{t("cancel.cancelButton")}
			</Button>
		</div>
	);
};
