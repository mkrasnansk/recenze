"use client";
import { cn } from "@/lib/utils";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { ButtonIcon } from "../ButtonIcon";

export const BackButton = ({ href, className, classIcon }) => {
	const router = useRouter();
	const dispatch = useDispatch();

	const handleChangePage = (href) => {
		dispatch(toggleVisibleEventSpiner(true));
		router.push(href);
	};

	return (
		<ButtonIcon
			icon="ArrowLeftIcon"
			type="button"
			iconClass={classIcon}
			className={cn(
				"flex-none rounded-md   text-sm font-semibold text-primary-950 shadow-2xl  hover:text-primary-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
				className
			)}
			press={() => (!!href ? handleChangePage(href) : router.back())}
		/>
	);
};
