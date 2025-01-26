"use client";

import { Gradient } from "@/app/components/Gradient";
import { BackButton } from "@/app/components/layout/BackButton";
import { TiniTopBar } from "@/app/components/layout/TiniTopBar";

const layout = ({ children }) => {
	return (
		<div className="text-secondary-950 antialiased">
			<div className="relative h-[100px] lg:h-[200px] ">
				<Gradient className="absolute inset-0 lg:inset-2 bottom-0 rounded-b-3xl lg:rounded-3xl ring-1 ring-inset ring-black/5 h-[100px] lg:h-[200px]" />
				<TiniTopBar />
				<BackButton
					href="/"
					className="hidden lg:block absolute z-20  right-10 top-7 lg:right-8 lg:top-4 shadow-none bg-transparent"
				/>
			</div>
			<div className="p-4">{children}</div>
		</div>
	);
};
export default layout;
