"use client";
import { TableProductsAdmin } from "./TableProductsAdmin";

export const ProductsAdmin = ({ data }) => {
	return (
		<div>
			<h1 className="text-center text-3xl font-semibold text-primary-900 my-4">Products Admin</h1>
			<TableProductsAdmin data={data} />;
		</div>
	);
};
