import { useI18n } from "@/locales/client";
import { BoltIcon } from "@heroicons/react/24/outline";
import React, { Fragment } from "react";

export const NotificationSoon = () => {
	const t = useI18n();
	return (
		<Fragment>
			<div className="shrink-0 pt-0.5">
				<BoltIcon className="size-10 rounded-full p-1 bg-primary-100 text-primary-500" />
			</div>
			<div className="ml-3 w-0 flex-1">
				<p className="text-sm font-medium text-secondary-900">{t("notifications.comming.title")}</p>
				<p className="mt-1 text-sm text-secondary-500">{t("notifications.comming.subtitle")}</p>
				{/* <div className="mt-4 flex gap-2">
          <button
            type="button"
            className="flex-none rounded-md bg-primary-950 px-3.5 py-2.5 text-sm font-semibold text-primary-100 shadow-sm hover:text-primary-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Accept
          </button>
          <button
            type="button"
            className="flex-none rounded-md bg-primary-50 px-3.5 py-2.5 text-sm font-semibold text-primary-950 shadow-sm hover:text-primary-900 border border-primary-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Decline
          </button>
        </div> */}
			</div>
		</Fragment>
	);
};
