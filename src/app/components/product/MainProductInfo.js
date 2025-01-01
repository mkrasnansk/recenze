import React from "react";
import { ProductData } from "./ProductData";

export const MainProductInfo = ({ data }) => {
	return <ProductData data={data} rating brand />;
};
