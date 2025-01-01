"use client";

import { BackButton } from "../layout/BackButton";
import { Container } from "../layout/Container";
import { Subheading } from "../Text";
import { Cover } from "./Cover";
import { ListProductImagesMobile } from "./ListProductImagesMobile";
import { ListProductImagesDesktop } from "./ListProductImagesDesktop";
import { MainProductInfo } from "./MainProductInfo";
import { ProductData } from "./ProductData";

export const Product = ({ data }) => {
	return (
		<Container className="relative mt-8">
			<div className="relative flex flex-col gap-4">
				<div className="flex flex-row items-center gap-4 divide-x divide-dotted divide-neutral-400">
					<div className="text-3xl font-bold uppercase text-center text-gray-950 bg-gradient-to-r from-amber-950 to-amber-600 bg-clip-text text-transparent">
						{data.title}
					</div>
					<div className="pl-4 text-amber-600">{data.seller}</div>
					{data.seller !== data.brand && <div className="pl-4 text-amber-600">{data.brand}</div>}
				</div>
				<div className="flex flex-col lg:flex-row gap-4">
					<div className="flex flex-col md:flex-row  gap-2 md:gap-5 ">
						<ListProductImagesDesktop size={60} images={data.images.list} />
						<div className="relative">
							<Cover cover={data.images.cover} data={data} rating />
							<div className="absolute bottom-0 flex md:hidden justify-center">
								<ListProductImagesMobile size={60} images={data.images.list} />
							</div>
						</div>
					</div>
					<div className=" max-h-[500px] border-r border-neutral-400 hidden lg:block"></div>
					<div className="relative ">
						<MainProductInfo data={data} />
						<div className="hidden absolute top-6 right-6 z-40 lg:block">
							<BackButton />
						</div>
					</div>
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
