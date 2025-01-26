"use client";

import { AdminTopBar } from "@/app/components/admin/AdminTopBar";
import { SelectAdminPages } from "@/app/components/admin/SelectAdminPages";
import { Gradient } from "@/app/components/Gradient";

const layout = ({ children }) => {
	return (
		<div className="text-secondary-950 antialiased">
			<div className="relative h-[200px] ">
				<Gradient className="absolute inset-0 lg:inset-2 bottom-0 rounded-b-3xl lg:rounded-3xl ring-1 ring-inset ring-black/5 h-[200px]" />
				<AdminTopBar />
			</div>
			<div className="flex justify-center  -mt-10 ">
				<div className="w-[300px] ">
					<SelectAdminPages />
				</div>
			</div>
			<div className="p-4">{children}</div>
		</div>
	);
};
export default layout;
