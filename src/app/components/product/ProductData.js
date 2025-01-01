"use client";
import { cn } from "@/lib/utils";
import { Subheading } from "../Text";
import { HeartIconToRating } from "./HeartIconToRating";
import { PlusItem } from "./components/PlusItem";
import { MinusItem } from "./components/MinusItem";

const BrandContent = ({ data }) => {
	return (
		<>
			<div className="mt-8 flex items-center gap-4">
				<div className="text-5xl font-medium text-gray-950">{data.title}</div>
				<div className="text-sm/5 text-gray-950/75">
					<p>{data.seller}</p>
					<p>{data.brand}</p>
				</div>
			</div>
			<div className="flex flex-col lg:flex-row">
				<div className="mt-8">
					<h3 className="text-sm/6 font-medium text-gray-950">
						Pros: <span className="text-xs/3 text-neutral-500">What We Liked</span>
					</h3>
					<ul className=" space-y-2">
						<PlusItem description={data.city} />
						<PlusItem description={data.country} />
						<PlusItem description={data.address} />
					</ul>
				</div>
				<div className="mt-8">
					<h3 className="text-sm/6 font-medium text-gray-950">
						Cons:
						<span className="text-xs/3 text-neutral-500">What We Didn’t Like</span>
					</h3>
					<ul className=" space-y-2">
						<MinusItem description={data.city} />
						<MinusItem description={data.country} />
						<MinusItem description={data.address} />
					</ul>
				</div>
			</div>
		</>
	);
};

const PropertiesContent = ({ data }) => {
	return (
		<>
			<div className="flex gap-1">
				<Subheading>Properties</Subheading>
			</div>
			<div className=" mt-8 flex items-center gap-4">
				<div className="text-3xl font-medium text-gray-950">{data.title}</div>
			</div>
			<div className="">
				<div className="text-xl font-medium text-gray-950">{data.subtitle}</div>
			</div>
			<div className="mt-8">
				<h3 className="text-sm/6 font-medium text-gray-950">Properties:</h3>
				<ul className="mt-3 space-y-3">
					<PlusItem description={data.city} />
					<PlusItem description={data.country} />
					<PlusItem description={data.address} />
				</ul>
			</div>
		</>
	);
};
const CommentsContent = ({ data }) => {
	return (
		<>
			<div className="flex gap-1">
				<Subheading>comments</Subheading>
			</div>
			<div className="mt-8  flex items-center gap-4">
				<div className="text-xl font-medium text-gray-950">{data.alias}</div>
			</div>
			<div className="mt-8">
				<h3 className="text-sm/6 font-medium text-gray-950">Properties:</h3>
				<ul className="mt-3 space-y-3">
					<PlusItem description={data.city} />
					<PlusItem description={data.country} />
					<PlusItem description={data.address} />
				</ul>
			</div>
		</>
	);
};

export const ProductData = ({ data, rating, brand, properties, comments }) => {
	return (
		<div className={cn(" flex-1 justify-end", !!brand ? " h-full" : "")}>
			<div className=" grid grid-cols-1 rounded-4xl ring-1 h-full ring-neutral-200/5  max-lg:w-lg max-lg:max-w-lg bg-neutral-300/5">
				<div className="grid grid-cols-1 rounded-4xl p-2 shadow shadow-black/5">
					<div className="md:rounded-3xl bg-neutral-100/5 px-10 lg:pt-10 pb-9  shadow-md ">
						{!!rating && (
							<div className="hidden lg:block">
								<HeartIconToRating id={data.id} data={data.rating} />
							</div>
						)}
						{!!brand && <BrandContent data={data} />}
						{!!properties && <PropertiesContent data={data} />}
						{!!comments && <CommentsContent data={data} />}
					</div>
				</div>
			</div>
		</div>
	);
};
