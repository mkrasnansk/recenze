"use client";
import React from "react";
import { TablePreregistrationEmials } from "./TablePreregistrationEmials";

export const PreRegistrationAdmin = ({ data }) => {
	return (
		<div>
			<h1 className="text-center text-3xl font-semibold text-primary-900 my-4">Pred registracia Admin</h1>
			<TablePreregistrationEmials data={data} />;
		</div>
	);
};
