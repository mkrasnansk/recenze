"use client";
import { cn } from "@/lib/utils";
import { Button } from "@headlessui/react";
import { ArrowLeftIcon, BackspaceIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import React from "react";

export const BackButton = ({ href, className, classIcon }) => {
	const router = useRouter();
	return (
		<div>
			<Button
				type="button"
				className={cn(
					"flex-none rounded-md  px-3.5 py-2.5 text-sm font-semibold text-amber-950 shadow-2xl shadow-black/50 hover:text-amber-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
					className
				)}
				onClick={() => (!!href ? router.push(href) : router.back())}
			>
				<ArrowLeftIcon className={cn("size-6", classIcon)} />
			</Button>
		</div>
	);
};
