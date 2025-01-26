"use client";
import { TableNewsletterEmials } from "./TableNewsletterEmials";

export const NewsletterAdmin = ({ data }) => {
	return (
		<div>
			<h1 className="text-center text-3xl font-semibold text-primary-900 my-4">Newsletter registracia Admin</h1>
			<TableNewsletterEmials data={data} />;
		</div>
	);
};
