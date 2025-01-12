"use client";
import { useState } from "react";
import { TextTruncate } from "../../TextTruncate";
import { Tooltip } from "../../Tooltip";
import { useI18n } from "@/locales/client";

export const MinusItem = ({ description, voteData }) => {
	const t = useI18n();

	const [collapsed, setCollapsed] = useState(true);
	console.log(voteData);
	return (
		<div
			className="cursor-pointer text-sm/6 flex items-center px-3 gap-2 bg-red-200 text-red-950 rounded-sm border border-red-300 hover:border-red-900"
			onClick={() => setCollapsed(!collapsed)}
		>
			<div className="w-2 h-2 bg-red-600 rounded-full "></div>
			{collapsed ? (
				<div className="flex items-center w-full justify-between">
					<TextTruncate className="w-full  ">{description}</TextTruncate>
					<div className="text-xxs/4 flex items-center gap-1">
						<Tooltip message={t("brand.rateUntilToDay")} direction="right">
							{voteData.disCount}x
						</Tooltip>
					</div>
				</div>
			) : (
				<div className="   w-full ">{description}</div>
			)}
		</div>
	);
};
