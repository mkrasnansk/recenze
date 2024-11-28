"use client";

import { Gradient } from "../Gradient";
import { Container } from "../layout/Container";
import { Cover } from "./Cover";
import { ListProductImages } from "./ListProductImages";

export const ProductContainer = ({ data }) => {
	console.log(data);

	return (
		<div className="m-5 relative">
			<Gradient className="absolute h-[500px]  w-full -bottom-36 rounded-3xl ring-1 ring-inset ring-black/5" />
			<Container className="relative">
				<div className="flex flex-col gap-4">
					<div>
						<Cover cover={data.images.cover} />
					</div>
					<div className="relative">
						<ListProductImages images={data.images.list} />
					</div>
				</div>
			</Container>
		</div>
	);
};
