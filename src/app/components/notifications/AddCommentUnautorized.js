"use client";
import { useI18n } from "@/locales/client";
import { CheckBadgeIcon, CheckIcon, TrashIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { HeartIcon } from "@heroicons/react/24/solid";
import { Fragment } from "react";
import { MdHeartBroken } from "react-icons/md";

export const AddCommentUnautorized = () => {
	const t = useI18n();
	return (
		<Fragment>
			<div className="shrink-0 pt-0.5">
				<XMarkIcon className="size-10 rounded-full p-1 bg-red-100 text-red-500" />
			</div>
			<div className="ml-3 w-0 flex-1">
				<p className="text-sm font-medium text-secondary-900">{t("notifications.addComment.unautorizedTitle")}</p>
				<p className="mt-1 text-sm text-secondary-500">{t("notifications.addComment.unautorizedSubtitle")}</p>
			</div>
		</Fragment>
	);
};
export const AddCommentAutorized = () => {
	const t = useI18n();
	return (
		<Fragment>
			<div className="shrink-0 pt-0.5">
				<CheckBadgeIcon className="size-10 rounded-full p-1  text-green-500" />
			</div>
			<div className="ml-3 w-0 flex-1">
				<p className="text-sm font-medium text-secondary-900">{t("notifications.addComment.okTitle")}</p>
				<p className="mt-1 text-sm text-secondary-500">{t("notifications.addComment.okSubtitle")}</p>
			</div>
		</Fragment>
	);
};
export const RemoveCommentAutorized = () => {
	const t = useI18n();
	return (
		<Fragment>
			<div className="shrink-0 pt-0.5">
				<TrashIcon className="size-10 rounded-full p-1  text-red-500" />
			</div>
			<div className="ml-3 w-0 flex-1">
				<p className="text-sm font-medium text-secondary-900">{t("notifications.addComment.delTitle")}</p>
				<p className="mt-1 text-sm text-secondary-500">{t("notifications.addComment.delSubtitle")}</p>
			</div>
		</Fragment>
	);
};
