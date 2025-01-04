"use client";
import { cn } from "@/lib/utils";
import { ArrowTurnLeftUpIcon, ArrowTurnUpLeftIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import dayjs from "dayjs";
import React from "react";

export const SubCommentItems = ({ subComments }) => {
	if (!subComments.length) {
		return;
	}
	console.log(subComments);

	return (
		<div className="ms-6 ">
			{subComments.map((sub, index) => {
				return (
					<div key={sub.commponetId} className="relative">
						{index === 0 && (
							<div className="absolute -left-[50px] -top-1">
								<div className="h-[20px] w-[35px] border border-r-0 border-t-0 border-amber-600 bg-neutral-200" />
							</div>
						)}
						<div className={cn("flex flex-col", "  border-l pl-4 -ml-4 border-amber-600" )}>
							<div className="flex gap-1 items-center">
								<div className="size-4 bg-amber-600 rounded-full"></div>
								<div className="text-amber-600">{sub.alias}</div>
								<div className="text-xs/3 text-neutral-500 ">{dayjs(sub.created_at).format("DD. MM. YYYY HH:mm")}</div>
							</div>
							<div className="text-balance text-neutral-700 italic font-light max-w-[500px]">{sub.message}</div>
						</div>
					</div>
				);
			})}
		</div>
	);
};
