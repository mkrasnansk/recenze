"use client";

import Loading from "@/app/[locale]/loading";
import { fetcher } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import { signIn, useSession } from "next-auth/react";
import useSWR from "swr";
import FormEditProfil from "./FormEditProfil";
import { useRouter } from "next/navigation";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";
import { useDispatch } from "react-redux";

export const MyProfileEdit = () => {
	const t = useI18n();
	const router = useRouter();
	const { data: session, status } = useSession();
	const dispatch = useDispatch();

	// const { data, error, isLoading, mutate, isValidating } = useSWR(`/api/user/favorites`, fetcher, {
	// 	revalidateIfStale: false,
	// 	revalidateOnFocus: false,
	// 	revalidateOnReconnect: false,
	// });

	if (status === "unauthenticated") {
		dispatch(toggleVisibleEventSpiner(true));
		signIn();
		return <div>Unauthenticated</div>;
	}

	// if (isLoading) {
	// 	return <Loading />;
	// }

	return (
		<div className="relative">
			<h1 className="text-center text-3xl font-semibold text-amber-900 lg:my-4">{t("ownProfile")}</h1>

			<FormEditProfil />
		</div>
	);
};
