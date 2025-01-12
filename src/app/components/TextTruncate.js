import { cn } from "@/lib/utils";
import { ExclamationCircleIcon } from "@heroicons/react/24/outline";
import React, { useState } from "react";
import { Tooltip } from "./Tooltip";

const getPosibleTooltip = (children, size) => {
	switch (size) {
		case "xxs":
			return children.length > 3;
		case "xs":
			return children.length > 8;
		case "md":
			return children.length > 19;
		case "lg":
			return children.length > 27;
		case "xl":
			return children.length > 35;
		case "2xl":
			return children.length > 51;
		case "3xl":
			return children.length > 70;
		default:
			return children.length > 19;
	}
};

export const TextTruncate = ({ className, children, size, tooltip, direction = "top" }) => {
	const [posibleTooltip, setPosibleTooltip] = useState(getPosibleTooltip(children, size));
	const [collapsed, setCollapsed] = useState(true);

	const wSize =
		size === "xxs"
			? ` max-w-[50px] `
			: size === "xs"
			? ` max-w-[100px] `
			: size === "md"
			? " max-w-[200px] "
			: size === "lg"
			? " max-w-[300px] "
			: size === "xl"
			? " max-w-[400px] "
			: size === "2xl"
			? " max-w-[800px] "
			: size === "3xl"
			? " max-w-[1200px] "
			: " max-w-[200px] ";
	return (
		<div
			className={cn("inline-block  ", wSize, collapsed ? "truncate" : "xl:truncate xl:line-clamp-none", className)}
			onClick={() => setCollapsed(!collapsed)}
		>
			{children}
			{!!tooltip && posibleTooltip && (
				<div className="absolute top-0 -right-6 mt-1 hidden xl:block">
					<Tooltip message={children} direction={direction}>
						<ExclamationCircleIcon className=" size-4" />
					</Tooltip>
				</div>
			)}
		</div>
	);
};
