"use client";
import { useSession } from "next-auth/react";
import { TableUserReviews } from "./TableUserReviews";
import { useI18n } from "@/locales/client";

export const UserReviews = ({ data }) => {
	const t = useI18n();
	const { data: session, status } = useSession();
	if (status === "unauthenticated") {
		return <div>Unauthenticated</div>;
	}

	console.log(data);

	return (
		<div>
			<h1 className="text-center text-3xl font-semibold text-amber-900 my-4">{t("ownRewiews")}</h1>
			<TableUserReviews data={data} />;
		</div>
	);
};
