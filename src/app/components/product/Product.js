"use client";

import { Container } from "../layout/Container";
import { ProductComments } from "./comments/ProductComments";
import { ProductTitle } from "./components/ProductTitle";
import { Cover } from "./Cover";
import { ProductEvaluation } from "./evaluation/ProductEvaluation";
import { ListProductImagesDesktop } from "./ListProductImagesDesktop";
import { ListProductImagesMobile } from "./ListProductImagesMobile";
import { MainProductInfo } from "./mainInfo/MainProductInfo";

export const Product = ({ data }) => {
	console.log(data);

	return (
		<Container className="relative md:mt-8">
			<div className="relative flex flex-col gap-4">
				<ProductTitle data={data} />
				<div className="flex flex-col lg:flex-row gap-4">
					<div className="flex flex-col lg:flex-row  gap-2 md:gap-5 ">
						<ListProductImagesDesktop size={60} images={data.images.list} />
						<div className="relative">
							<Cover cover={data.images.cover} data={data} rating />
							<div className="absolute bottom-0 flex lg:hidden justify-center">
								<ListProductImagesMobile size={60} images={data.images.list} />
							</div>
						</div>
					</div>
					<div className="border-r border-neutral-400 hidden lg:block"></div>
					<div className="relative wfull md:w-1/2 ">
						<MainProductInfo data={data} />
					</div>
				</div>
				<div className=" flex flex-col gap-1 p-4 ">
					<ProductEvaluation id={data.id} allowed={!!data.allovComments} />
					<ProductComments id={data.id} allowed={!!data.allovComments} />
				</div>
				{/* <div className=" hidden md:flex">
					<div className="md:hidden grid grid-cols-1 w-full rounded-4xl ring-1 h-full ring-neutral-200/5  max-lg:w-lg max-lg:max-w-lg bg-neutral-300/5">
						<div className="grid grid-cols-1 rounded-4xl p-2 shadow shadow-black/5">
							<div className="relative rounded-3xl bg-neutral-100/5 p-10 pb-9 shadow-md  ">
								<div className="absolute">
									<Subheading>images</Subheading>
								</div>
								<ListProductImagesMobile images={data.images.list} />
							</div>
						</div>
					</div>
				</div> */}
				{/* <div className="relative">
					<ProductData data={data} properties />
				</div>
				<div className="relative">
					<ProductData data={data} comments />
				</div> */}
			</div>
		</Container>
	);
};
