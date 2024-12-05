"use client";
import { updateProductRating } from "@/actions/db/update/productRating";
import { cn } from "@/lib/utils";
import { HandThumbDownIcon, HandThumbUpIcon } from "@heroicons/react/20/solid";
import { HeartIcon, MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { Subheading } from "../Text";
import { useDispatch, useSelector } from "react-redux";
import { toggleRating } from "@/store/features/rating/ratingSlice";

function PlusItem({ description, disabled = false }) {
	return (
		<li
			data-disabled={disabled ? true : undefined}
			className="flex items-start gap-4 text-sm/6 text-gray-950/75 data-[disabled]:text-gray-950/25"
		>
			<span className="inline-flex h-6 items-center">
				<PlusIcon className="size-[0.9375rem] shrink-0 text-green-600" />
			</span>
			{disabled && <span className="sr-only">Not included:</span>}
			{description}
			<span className="  flex justify-center items-center ">
				<span className="flex justify-center items-center text-xxs/3 text-green-800 p-0.5 h-3.5 border border-green-500">
					344
				</span>
				<HandThumbUpIcon className="size-5 text-green-500" />
			</span>
		</li>
	);
}

function MinusItem({ description, disabled = false }) {
	return (
		<li
			data-disabled={disabled ? true : undefined}
			className="flex items-start gap-4 text-sm/6 text-gray-950/75 data-[disabled]:text-gray-950/25"
		>
			<span className="inline-flex h-6 items-center">
				<MinusIcon className="size-[0.9375rem] shrink-0 text-red-500" />
			</span>
			{disabled && <span className="sr-only">Not included:</span>}
			{description}
			<span className="  flex justify-center items-center ">
				<HandThumbDownIcon className="size-5 text-red-200" />
				<span className="flex justify-center items-center text-xxs/3 text-red-800 p-0.5 h-3.5 border border-red-200">
					344
				</span>
			</span>
		</li>
	);
}

const HeartIconToRating = ({ id }) => {
	const productsRating = useSelector((state) => state.rating.products);
	const [favorites, setFavorites] = useState(productsRating.includes(id));
	const dispatch = useDispatch();

	const handleSetFavorite = () => {
		dispatch(toggleRating({ id: id, favorite: !favorites }));
		updateProductRating({ id: id, increase: !favorites });
	};

	return (
		<HeartIcon
			onClick={handleSetFavorite}
			className={cn(
				"size-5 text-amber-700 cursor-pointer hover:scale-105 ",
				productsRating.includes(id) ? "fill-amber-600" : ""
			)}
		/>
	);
};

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
			<div className="-m-2 grid grid-cols-1 rounded-4xl ring-1 h-full ring-neutral-200/5  max-lg:w-lg max-lg:max-w-lg bg-neutral-300/5">
				<div className="grid grid-cols-1 rounded-4xl p-2 shadow-md shadow-black/5">
					<div className="rounded-3xl bg-neutral-100/5 p-10 pb-9 shadow-md ">
						{!!rating && (
							<div className="flex gap-1">
								<div>
									<HeartIconToRating id={data.id} />
								</div>
								<Subheading className={cn(!!data.rating ? "" : "text-neutral-300")}>
									{!!data.rating ? data.rating : "first rate"}
								</Subheading>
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
