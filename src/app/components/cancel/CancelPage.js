"use client";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useCallback } from "react";
import { NewsLetterCancel } from "./NewsLetterCancel";

export const CancelPage = () => {
	const searchParams = useSearchParams();
	const router = useRouter();
	const token = searchParams.get("token");
    
	const renderSite = useCallback(() => {
		const site = token.slice(0, 2);
		const tokenParts = token.split(".");
		const mail = tokenParts.slice(2).join(".");

		if (site === "lt") {
			return <NewsLetterCancel mail={mail} />;
		}
		router.push("/not-found");
	}, []);

	return <div>{renderSite()}</div>;
};
