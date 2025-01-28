"use client";

import { useState } from "react";
import { Container } from "../layout/Container";
import { ProductComments } from "./comments/ProductComments";
import { ProductTitle } from "./components/ProductTitle";
import { Cover } from "./Cover";
import { ProductEvaluation } from "./evaluation/ProductEvaluation";
import { ListProductImagesDesktop } from "./ListProductImagesDesktop";
import { ListProductImagesMobile } from "./ListProductImagesMobile";
import { MainProductInfo } from "./mainInfo/MainProductInfo";

export const Product = ({ data }) => {
	const [imageArray, setImageArray] = useState([
		...data.images.list.filter((e) => !!e),
		!!data.images?.cover ? data.images.cover : null,
	]);

	return (
		<Container className="relative md:mt-8">
			<div className="relative flex flex-col gap-4">
				<ProductTitle data={data} />
				<div className="flex flex-col lg:flex-row gap-4">
					<div className="flex flex-col lg:flex-row  gap-2 md:gap-5 ">
						<ListProductImagesDesktop size={60} images={imageArray} />
						<div className="relative">
							<Cover cover={data.images?.cover} data={data} rating />
							<div className="absolute bottom-0 flex lg:hidden justify-center">
								<ListProductImagesMobile size={60} images={imageArray} />
							</div>
						</div>
					</div>
					<div className="border-r border-secondary-400 hidden lg:block"></div>
					<div className="relative wfull md:w-1/2 ">
						<MainProductInfo data={data} />
					</div>
				</div>
				<div className=" flex flex-col gap-1 p-4 ">
					<ProductEvaluation id={data.id} allowed={!!data.allovComments} />
					<ProductComments id={data.id} allowed={!!data.allovComments} />
				</div>
			</div>
		</Container>
	);
};
