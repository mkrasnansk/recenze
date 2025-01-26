"use client";
import Loading from "@/app/[locale]/loading";
import { useI18n } from "@/locales/client";
import { handleOpenModal, handleTemplateModal } from "@/store/features/modal/modalSlice";
import { signIn, useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { EditProductReview } from "./edit/EditProductReview";
import { TableUserReviews } from "./TableUserReviews";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";
import { useRouter } from "next/navigation";

export const UserReviews = () => {
	const t = useI18n();
	const { data: session, status } = useSession();
	const [dataState, setDataState] = useState(null);
	const dispatch = useDispatch();
	const router = useRouter();
	useEffect(() => {
		refreshData();
	}, []);

	const refreshData = async () => {
		const res = await fetch("/api/user/reviews", { method: "GET", revalidate: 5 });
		const newData = await res.json();
		setDataState(newData);
	};

	const openEditModal = (row) => {
		dispatch(toggleVisibleEventSpiner(true));
		router.push(`/profile/reviews/edit/${row.id}`);
		// dispatch(
		// 	handleTemplateModal(() => (
		// 		<div className="w-full md:w-[888px] p-4">
		// 			<EditProductReview data={row} refresh={() => refreshData()} />
		// 		</div>
		// 	))
		// );
		// dispatch(handleOpenModal(true));
	};

	if (status === "unauthenticated") {
		dispatch(toggleVisibleEventSpiner(true));
		signIn();
		return <div>Unauthenticated</div>;
	}

	return (
		<div className="relative">
			<h1 className="text-center text-3xl font-semibold text-primary-900 lg:my-4">{t("ownRewiews")}</h1>

			{!!dataState ? <TableUserReviews data={dataState} editModal={openEditModal} /> : null}
		</div>
	);
};
