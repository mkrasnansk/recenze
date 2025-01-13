"use client";
import { useI18n } from "@/locales/client";
import { Button } from "@headlessui/react";
import { ArrowPathIcon } from "@heroicons/react/24/outline";
import { signIn, useSession } from "next-auth/react";
import { Suspense, useEffect, useState } from "react";
import { TableUserReviews } from "./TableUserReviews";
import Loading from "@/app/[locale]/loading";
import { useDispatch } from "react-redux";
import { EditProductReview } from "./edit/EditProductReview";
import { handleOpenModal, handleTemplateModal } from "@/store/features/modal/modalSlice";

export const UserReviews = () => {
	const t = useI18n();
	const { data: session, status } = useSession();
	const [dataState, setDataState] = useState(null);
	const dispatch = useDispatch();

	useEffect(() => {
		refreshData();
	}, []);

	const refreshData = async () => {
		const res = await fetch("/api/user/reviews", { method: "GET", revalidate: 5 });
		const newData = await res.json();
		setDataState(newData);
	};

	const openEditModal = (row) => {
		dispatch(
			handleTemplateModal(() => (
				<div className="w-full md:w-[888px] p-4">
					<EditProductReview data={row} refresh={() => refreshData()} />
				</div>
			))
		);
		dispatch(handleOpenModal(true));
	};

	if (status === "unauthenticated") {
		signIn();
		return <div>Unauthenticated</div>;
	}

	return (
		<div className="relative">
			<h1 className="text-center text-3xl font-semibold text-amber-900 lg:my-4">{t("ownRewiews")}</h1>

			{!!dataState ? <TableUserReviews data={dataState} editModal={openEditModal} /> : <Loading />}
		</div>
	);
};
