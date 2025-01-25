"use client";
import React from "react";
import { EditProductReview } from "./EditProductReview";
import useSWR from "swr";
import { fetcher } from "@/lib/utils";
import Loading from "@/app/[locale]/loading";

export const EditProduct = ({ id }) => {
	const { data, error, isLoading, mutate, isValidating } = useSWR(`/api/user/reviews/edit?id=${id}`, fetcher, {
		revalidateIfStale: false,
		revalidateOnFocus: false,
		revalidateOnReconnect: false,
	});

	if (isLoading) return <Loading />;
	console.log(data, "data from edit product");

	return <EditProductReview data={data} mutate={mutate} />;
};
