"use client";
import { useI18n } from "@/locales/client";
import { Button } from "@headlessui/react";
import { ArrowPathIcon } from "@heroicons/react/24/outline";
import { useSession } from "next-auth/react";
import { Suspense, useEffect, useState } from "react";
import { TableUserReviews } from "./TableUserReviews";
import Loading from "@/app/[locale]/loading";

export const UserReviews = () => {
	const t = useI18n();
	const { data: session, status } = useSession();
	const [dataState, setDataState] = useState([]);

	if (status === "unauthenticated") {
		return <div>Unauthenticated</div>;
	}

	const refreshData = async () => {
		const res = await fetch("/api/user/reviews", { method: "GET", revalidate: 5 });
		const newData = await res.json();
		setDataState(newData);
	};

	useEffect(() => {
		refreshData();
	}, []);

	return (
		<div className="relative">
			<h1 className="text-center text-3xl font-semibold text-amber-900 my-4">{t("ownRewiews")}</h1>
			<Button
				type="button"
				className="absolute top-0 right-6 focus:animate-select-spin duration-500  flex-none rounded-md  px-3.5 py-2.5 text-sm font-bold text-amber-950  hover:text-amber-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white  "
				onClick={refreshData}
			>
				<ArrowPathIcon className="size-6" />
			</Button>
			<Suspense fallback={<Loading />}>
				<TableUserReviews data={dataState} />
			</Suspense>
		</div>
	);
};
