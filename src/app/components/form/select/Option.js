import React from "react";
import { cn } from "@/lib/utils";

export const Option = ({ children, isSelected, innerProps, ...rest }) => {
	return (
		<div
			className={cn(
				"z-50 react-select__option py-[7px] px-2.5 text-primary-900 hover:cursor-pointer hover:bg-primary-50 hover:text-primary-950-dim w-full",
				{
					"react-select__option_selected": isSelected,
				}
			)}
			id={innerProps.id}
			tabIndex={innerProps.tabIndex}
			onClick={innerProps.onClick}
		>
			{children}
		</div>
	);
};
