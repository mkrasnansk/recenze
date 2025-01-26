import { cn } from "@/lib/utils";
import { useState } from "react";

export const Tooltip = ({ message, children, direction = "right", className, classNameMsg = "" }) => {
	const [show, setShow] = useState(false);

	if (!message) {
		return <span className="flex justify-center">{children}</span>;
	}

	return (
		<div className={cn("relative flex flex-col  group", className)}>
			<span className="" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
				{children}
			</span>
			<div
				className={cn("absolute whitespace-nowrap bottom-full flex-col items-center hidden", {
					"left-1/2 -translate-x-1/2": direction === "top",
					"left-0": direction === "left",
					"right-0": direction === "right",
					"left-1/2 -translate-x-1/2 -bottom-full z-10 inset-0 ": direction === "bottom",
					" right-full top-full z-10  ": direction === "bottomright",
					" left-full top-full z-10  ": direction === "bottomleft",
					flex: show,
				})}
			>
				<span
					className={cn(
						"p-2 text-xs  rounded-md shadow-lg  text-secondary-50 bg-primary-800 text-balance min-w-[150px] lg:min-w-[300px] ",
						classNameMsg
					)}
				>
					{message}
				</span>
				<div
					className={cn("size-3 -mt-2 rotate-45 bg-primary-800", classNameMsg, {
						hidden: direction === "top",
						hidden: direction === "bottom",
						hidden: direction === "bottomright",
						"ms-1.5 self-start": direction === "left",
						"me-1.5 self-end": direction === "right",
					})}
				/>
			</div>
		</div>
	);
};
