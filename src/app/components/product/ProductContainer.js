"use client";

import { Gradient } from "../Gradient";
import { Container } from "../layout/Container";
import { Cover } from "./Cover";
import { ListProductImages } from "./ListProductImages";
import { ProductData } from "./ProductData";

export const ProductContainer = ({ data }) => {
	console.log(data);

	return (
		<div className="m-5 relative">
			<Container className="relative">
				<div className="relative flex flex-col gap-4">
					<div className="flex flex-row justify-between gap-10 ">
						<div>
							<Cover cover={data.images.cover} />
						</div>
						<div className="w-2/3 h-[500px]">
							<ProductData data={data} rating brand />
						</div>
					</div>
					<div className="flex justify-center">
						<ListProductImages images={data.images.list} />
					</div>
					<div>
						<div className="border border-t-0 border-x-0 border-neutral-300 w-full mb-6 mt-4 border-dashed"></div>
					</div>
					<div className="relative">
						<ProductData data={data} properties />
					</div>
					<div className="relative">
						<ProductData data={data} comments />
					</div>
				</div>
			</Container>
		</div>
	);
};
