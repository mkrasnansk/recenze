"use client";
import { useI18n } from "@/locales/client";
import { CheckIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { HeartIcon } from "@heroicons/react/24/solid";
import { Fragment } from "react";
import { MdHeartBroken } from "react-icons/md";

export const AddVotesUnautorized = () => {
	const t = useI18n();
	return (
		<Fragment>
			<div className="shrink-0 pt-0.5">
				<XMarkIcon className="size-10 rounded-full p-1 bg-red-100 text-red-500" />
			</div>
			<div className="ml-3 w-0 flex-1">
				<p className="text-sm font-medium text-secondary-900">{t("notifications.evaluation.unautorizedTitle")}</p>
				<p className="mt-1 text-sm text-secondary-500">{t("notifications.evaluation.unautorizedSubtitle")}</p>
			</div>
		</Fragment>
	);
};
export const AddVotesAutorized = () => {
	const t = useI18n();
	return (
		<Fragment>
			<div className="shrink-0 pt-0.5">
				<HeartIcon className="size-10 rounded-full p-1  text-red-500" />
			</div>
			<div className="ml-3 w-0 flex-1">
				<p className="text-sm font-medium text-secondary-900">{t("notifications.evaluation.okTitle")}</p>
				<p className="mt-1 text-sm text-secondary-500">{t("notifications.evaluation.okSubtitle")}</p>
			</div>
		</Fragment>
	);
};
export const RemoveVotesAutorized = () => {
	const t = useI18n();
	return (
		<Fragment>
			<div className="shrink-0 pt-0.5">
				<MdHeartBroken className="size-10 rounded-full p-1  text-red-500" />
			</div>
			<div className="ml-3 w-0 flex-1">
				<p className="text-sm font-medium text-secondary-900">{t("notifications.evaluation.delTitle")}</p>
				<p className="mt-1 text-sm text-secondary-500">{t("notifications.evaluation.delSubtitle")}</p>
			</div>
		</Fragment>
	);
};
