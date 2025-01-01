import React from "react";

export const ProductTitle = ({ data }) => {
	return (
		<div className="hidden md:flex flex-row items-center gap-4 divide-x divide-dotted divide-neutral-400">
			<div className="text-3xl font-bold uppercase text-center text-gray-950 bg-gradient-to-r from-amber-950 to-amber-600 bg-clip-text text-transparent">
				{data.title}
			</div>
			<div className="pl-4 text-amber-600">{data.seller}</div>
			{data.seller !== data.brand && <div className="pl-4 text-amber-600">{data.brand}</div>}
		</div>
	);
};
