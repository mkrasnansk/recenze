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
				<div className="flex flex-col gap-4">
					<div className="flex flex-row justify-between ">
						<div>
							<Cover cover={data.images.cover} />
						</div>
						<div className="w-1/2">
							<ProductData data={data} />
						</div>
					</div>
					<div className="relative">
						<ListProductImages images={data.images.list} />
					</div>
					<div>
						<div className="border border-t-0 border-x-0 border-neutral-300 w-full mb-6 mt-24 border-dashed"></div>
					</div>
					<div className="relative">
						<ProductData data={data} />
					</div>
				</div>
			</Container>
		</div>
	);
};
