"use client";
import { HandThumbDownIcon, MinusIcon } from "@heroicons/react/24/outline";

export const MinusItem = ({ description, disabled = false }) => {
	return (
		<li
			data-disabled={disabled ? true : undefined}
			className="flex items-start gap-4 text-sm/6 text-gray-950/75 data-[disabled]:text-gray-950/25"
		>
			<span className="inline-flex h-6 items-center">
				<MinusIcon className="size-[0.9375rem] shrink-0 text-red-500" />
			</span>
			{disabled && <span className="sr-only">Not included:</span>}
			{description}
			<span className="  flex justify-center items-center ">
				<HandThumbDownIcon className="size-5 text-red-200" />
				<span className="flex justify-center items-center text-xxs/3 text-red-800 p-0.5 h-3.5 border border-red-200">
					344
				</span>
			</span>
		</li>
	);
};
