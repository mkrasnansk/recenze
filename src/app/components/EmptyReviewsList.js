"use client";

import React from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { Button } from "@headlessui/react";
import { ModalAdding } from "./home/create/ModalAdding";
import { useDispatch, useSelector } from "react-redux";
import { handleOpenModal, handleTemplateModal } from "@/store/features/modal/modalSlice";
import { signIn, useSession } from "next-auth/react";
import { useI18n } from "@/locales/client";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";
import { useRouter } from "next/navigation";
export const EmptyReviewsList = () => {
	const searchingMemoValue = useSelector((state) => state.searching.memoSearchingValue);
	const t = useI18n();
	const dispatch = useDispatch();
	const router = useRouter();
	const { data: session, status } = useSession();

	const openAddProduct = () => {
		if (status === "unauthenticated") {
			dispatch(toggleVisibleEventSpiner(true));
			signIn();
			return;
		}

		router.push("/product/create");
	};
	return (
		<div className=" flex flex-col mt-4 md:px-16 md:py-10 text-center justify-center items-center">
			<div className="flex justify-center">
				<ExclamationTriangleIcon className="size-8 text-brand-300" />
			</div>
			<div className="flex flex-col justify-center items-center text-sm/3 text-primary ">
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.5, delay: 0.4, ease: "easeInOut" }}
					key={"first"}
					className=" p-2 "
				>
					<h2 className="font-semibold text-primary ">{t("search.notFoundResults.one")}</h2>
				</motion.div>{" "}
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.5, delay: 1, ease: "easeInOut" }}
					key={"second"}
					className="   p-2 "
				>
					<h2 className=" text-brand-500 text-2xl font-thin uppercase">{searchingMemoValue}</h2>
				</motion.div>
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.8, delay: 2, ease: "easeInOut" }}
					key={"btn"}
					className=" mt-2"
				>
					<Button
						type="button"
						className="flex-none rounded-md bg-brand-500 px-3.5 py-2.5 text-sm font-semibold text-secondary-50 shadow-sm hover:text-secondary-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
						onClick={openAddProduct}
					>
						{t("create.add")}
					</Button>
				</motion.div>
			</div>
		</div>
	);
};
