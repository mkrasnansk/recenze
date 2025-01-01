"use client";

import { BackButton } from "../layout/BackButton";
import { Container } from "../layout/Container";
import { Subheading } from "../Text";
import { Cover } from "./Cover";
import { ListProductImages } from "./ListProductImages";
import { ListProductImagesDesktop } from "./ListProductImagesDesktop";
import { MainProductInfo } from "./MainProductInfo";
import { ProductData } from "./ProductData";

export const Product = ({ data }) => {
	return (
		<Container className="relative">
			<div className="relative flex flex-col gap-4">
				<div className="  flex flex-col lg:flex-row justify-between gap-2 lg:gap-10 ">
					<ListProductImagesDesktop size={60} images={data.images.list} />

					<div className="relative">
						<Cover cover={data.images.cover} data={data} rating />
						<div className="absolute bottom-0 flex md:hidden justify-center">
							<ListProductImages size={60} images={data.images.list} />
						</div>
					</div>
					<div className="relative lg:w-2/3 lg:h-[500px]">
						<MainProductInfo data={data} />
						<div className="hidden absolute top-6 right-6 z-40 lg:block">
							<BackButton />
						</div>
					</div>
				</div>
				<div className=" hidden md:flex">
					<div className="md:hidden grid grid-cols-1 w-full rounded-4xl ring-1 h-full ring-neutral-200/5  max-lg:w-lg max-lg:max-w-lg bg-neutral-300/5">
						<div className="grid grid-cols-1 rounded-4xl p-2 shadow shadow-black/5">
							<div className="relative rounded-3xl bg-neutral-100/5 p-10 pb-9 shadow-md  ">
								<div className="absolute">
									<Subheading>images</Subheading>
								</div>
								<ListProductImages images={data.images.list} />
							</div>
						</div>
					</div>
				</div>
				<div className="relative">
					<ProductData data={data} properties />
				</div>
				<div className="relative">
					<ProductData data={data} comments />
				</div>
			</div>
		</Container>
	);
};
