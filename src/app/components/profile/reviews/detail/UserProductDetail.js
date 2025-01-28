"use client";
import { Container } from "@/app/components/layout/Container";
import { ProductTitle } from "@/app/components/product/components/ProductTitle";
import { Cover } from "@/app/components/product/Cover";
import { ListProductImagesDesktop } from "@/app/components/product/ListProductImagesDesktop";
import { ListProductImagesMobile } from "@/app/components/product/ListProductImagesMobile";
import { MainProductInfo } from "@/app/components/product/mainInfo/MainProductInfo";
import React, { useState } from "react";

export const UserProductDetail = ({ data }) => {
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
			</div>
		</Container>
	);
};
