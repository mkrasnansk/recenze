import { cn } from "@/lib/utils";
import React from "react";

export const TextTruncate = ({ className, children, size }) => {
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
	return <div className={cn("inline-block truncate", wSize, className)}>{children}</div>;
};
