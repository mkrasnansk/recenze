"use client";
import React from "react";
import { FormEditUserAdmin } from "./FormEditUserAdmin";
import useSWR from "swr";
import { fetcher } from "@/lib/utils";

export const EditUserAdmin = ({ data }) => {
	// const { data, error, isLoading, mutate, isValidating } = useSWR(`/api/user/info`, fetcher, {
	// 	revalidateIfStale: false,
	// 	revalidateOnFocus: false,
	// 	revalidateOnReconnect: false,
	// });

	return <FormEditUserAdmin user={data} />;
};
