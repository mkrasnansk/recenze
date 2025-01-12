"use client";
import { useState } from "react";
import { TextTruncate } from "../../TextTruncate";

export const MinusItem = ({ description }) => {
	const [collapsed, setCollapsed] = useState(true);
	return (
		<div
			className="cursor-pointer text-sm/6 flex items-center px-3 gap-2 bg-red-200 text-red-950 rounded-sm border border-red-300 hover:border-red-900"
			onClick={() => setCollapsed(!collapsed)}
		>
			<div className="w-2 h-2 bg-red-600 rounded-full "></div>
			{collapsed ? (
				<TextTruncate className="w-full  ">{description}</TextTruncate>
			) : (
				<div className="   w-full ">{description}</div>
			)}
		</div>
	);
};
