"use client";

import { Gradient } from "@/app/components/Gradient";
import { BackButton } from "@/app/components/layout/BackButton";
import { TiniTopBar } from "@/app/components/layout/TiniTopBar";

const layout = ({ children }) => {
	return (
		<div className="text-secondary-950 antialiased">
			<div className="relative h-[100px] md:h-[200px] hidden md:block">
				<Gradient className="absolute inset-0 lg:inset-2 bottom-0 rounded-b-3xl lg:rounded-3xl ring-1 ring-inset ring-black/5 h-[100px] md:h-[200px]" />
				<TiniTopBar ofBanner={true} />
				<div className="hidden md:block absolute z-20 right-8 top-4">
					<BackButton href="/" />
				</div>
			</div>
			<div>{children}</div>
		</div>
	);
};
export default layout;
