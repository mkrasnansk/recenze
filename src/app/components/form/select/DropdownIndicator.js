"use client";

import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { components } from "react-select";

export const DropdownIndicator = (props) => {
	return (
		<components.DropdownIndicator {...props}>
			<ChevronDownIcon className="w-4 h-4 text-primary-900" />
		</components.DropdownIndicator>
	);
};
