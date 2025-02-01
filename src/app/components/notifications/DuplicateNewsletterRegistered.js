"use client";
import { useI18n } from "@/locales/client";
import { CheckIcon } from "@heroicons/react/24/outline";
import { Fragment } from "react";

export const DuplicateNewsletterRegistered = () => {
	const t = useI18n();
	return (
		<Fragment>
			<div className="shrink-0 pt-0.5">
				<CheckIcon className="size-10 rounded-full p-1 bg-red-100 text-red-500" />
			</div>
			<div className="ml-3 w-0 flex-1">
				<p className="text-sm font-medium text-secondary-900">
					{t("notifications.addNewsletterRegistered.dupliTitle")}
				</p>
				<p className="mt-1 text-sm text-secondary-500">{t("notifications.addNewsletterRegistered.dupliSubtitle")}</p>
			</div>
		</Fragment>
	);
};
