"use client";
import { useState } from "react";
import { TextTruncate } from "../../TextTruncate";
import { useI18n } from "@/locales/client";
import { Tooltip } from "../../Tooltip";

export const PlusItem = ({ description, voteData }) => {
	const t = useI18n();
	const [collapsed, setCollapsed] = useState(true);

	return (
		<div
			className="cursor-pointer text-sm/6 flex  items-center px-3 gap-2 bg-green-200 text-green-950 rounded-sm border border-green-300 hover:border-green-900"
			onClick={() => setCollapsed(!collapsed)}
		>
			<div className="w-2 h-2 bg-green-600 rounded-full "></div>
			{collapsed ? (
				<div className="flex items-center w-full justify-between">
					<TextTruncate className="w-full  ">{description}</TextTruncate>
					<div className="text-xxs/4 flex items-center gap-1">
						<Tooltip message={t("brand.rateUntilToDay")} direction="right">
							{voteData.prosCount}x
						</Tooltip>
					</div>
				</div>
			) : (
				<div className="   w-full ">{description}</div>
			)}
		</div>
	);
};
