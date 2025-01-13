"use client";
import { cn } from "@/lib/utils";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";
import { Button } from "@headlessui/react";
import { ArrowLeftIcon, BackspaceIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import React from "react";
import { useDispatch } from "react-redux";

export const BackButton = ({ href, className, classIcon }) => {
	const router = useRouter();
	const dispatch = useDispatch();

	const handleChangePage = (href) => {
		dispatch(toggleVisibleEventSpiner(true));
		router.push(href);
	};

	return (
		<div>
			<Button
				type="button"
				className={cn(
					"flex-none rounded-md  px-3.5 py-2.5 text-sm font-semibold text-amber-950 shadow-2xl shadow-black/50 hover:text-amber-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
					className
				)}
				onClick={() => (!!href ? handleChangePage(href) : router.back())}
			>
				<ArrowLeftIcon className={cn("size-6", classIcon)} />
			</Button>
		</div>
	);
};
