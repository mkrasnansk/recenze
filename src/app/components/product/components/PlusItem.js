"use client";
import { HandThumbUpIcon, PlusIcon } from "@heroicons/react/24/outline";

export const PlusItem = ({ description, disabled = false }) => {
	return (
		<li
			data-disabled={disabled ? true : undefined}
			className="flex items-start gap-4 text-sm/6 text-gray-950/75 data-[disabled]:text-gray-950/25"
		>
			<span className="inline-flex h-6 items-center">
				<PlusIcon className="size-[0.9375rem] shrink-0 text-green-600" />
			</span>
			{disabled && <span className="sr-only">Not included:</span>}
			{description}
			<span className="  flex justify-center items-center ">
				<span className="flex justify-center items-center text-xxs/3 text-green-800 p-0.5 h-3.5 border border-green-500">
					344
				</span>
				<HandThumbUpIcon className="size-5 text-green-500" />
			</span>
		</li>
	);
};
