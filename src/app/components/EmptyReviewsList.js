"use client";

import React from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { Button } from "@headlessui/react";
import { ModalAdding } from "./home/create/ModalAdding";
import { useDispatch } from "react-redux";
import { handleOpenModal, handleTemplateModal } from "@/store/features/modal/modalSlice";
import { signIn, useSession } from "next-auth/react";
import { useI18n } from "@/locales/client";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";
export const EmptyReviewsList = () => {
	const t = useI18n();
	const dispatch = useDispatch();
	const { data: session, status } = useSession();

	const openAddProduct = () => {
		if (status === "unauthenticated") {
			dispatch(toggleVisibleEventSpiner(true));
			signIn();
			return;
		}

		dispatch(
			handleTemplateModal(() => (
				<div className="w-full md:w-[888px] p-4 ">
					<ModalAdding />
				</div>
			))
		);
		dispatch(handleOpenModal(true));
	};
	return (
		<div className=" flex flex-col mt-4 md:px-16 md:py-10 text-center ">
			<div className="flex justify-center">
				<ExclamationTriangleIcon className="size-8 text-amber-900" />
			</div>
			<h2 className="font-semibold text-amber-950">{t("search.notFoundResults.one")}</h2>
			<div className="flex flex-col justify-center items-center text-sm/3 text-amber-900 ">
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.5, delay: 0.4, ease: "easeInOut" }}
					key={"first"}
					className=" border-b border-amber-300 p-2 "
				>
					{t("search.notFoundResults.two")}
				</motion.div>{" "}
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.5, delay: 1, ease: "easeInOut" }}
					key={"second"}
					className="  border-b border-amber-300 p-2 "
				>
					{t("search.notFoundResults.three")}
				</motion.div>
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.5, delay: 1.6, ease: "easeInOut" }}
					key={"third"}
					className="  p-2 "
				>
					{t("search.notFoundResults.four")}
				</motion.div>
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.5, delay: 2.2, ease: "easeInOut" }}
					key={"fourth"}
					className="text-md font-semibold text-amber-950 p-4  uppercase"
				>
					{t("or")}
				</motion.div>
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.8, delay: 3, ease: "easeInOut" }}
					key={"btn"}
					className=" mt-2"
				>
					<Button
						type="button"
						className="flex-none rounded-md bg-amber-950 px-3.5 py-2.5 text-sm font-semibold text-amber-100 shadow-sm hover:text-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
						onClick={openAddProduct}
					>
						{t("create.add")}
					</Button>
				</motion.div>
			</div>
		</div>
	);
};
