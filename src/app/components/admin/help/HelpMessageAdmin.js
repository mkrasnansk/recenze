"use client";
import React from "react";
import ListHelpMessages from "./ListHelpMessages";

export const HelpMessageAdmin = ({ data }) => {
	return (
		<div>
			<h1 className="text-center text-3xl font-semibold text-primary-900 my-4">Help Message Admin</h1>
			<ListHelpMessages data={data} />
		</div>
	);
};
