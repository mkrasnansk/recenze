import React, { useState } from "react";
import { ImageWrapper } from "../ImageWrapper";
import { HeartIcon, PhotoIcon, PlusIcon } from "@heroicons/react/24/outline";
import { Subheading } from "../Text";
import { Button } from "@headlessui/react";
import { cn } from "@/lib/utils";

function FeatureItem({ description, disabled = false }) {
	return (
		<li
			data-disabled={disabled ? true : undefined}
			className="flex items-start gap-4 text-sm/6 text-gray-950/75 data-[disabled]:text-gray-950/25"
		>
			<span className="inline-flex h-6 items-center">
				<PlusIcon className="size-[0.9375rem] shrink-0 fill-gray-950/25" />
			</span>
			{disabled && <span className="sr-only">Not included:</span>}
			{description}
		</li>
	);
}

const HeartIconToRating = () => {
	const [favorites, setFavorites] = useState(false);
	return (
		<HeartIcon
			onClick={() => setFavorites(!favorites)}
			className={cn("size-5 text-amber-700 cursor-pointer hover:scale-105 ", favorites ? "fill-amber-600" : "")}
		/>
	);
};

export const ProductData = ({ data }) => {
	return (
		<div className=" flex-1 justify-end">
			<div className="-m-2 grid grid-cols-1 rounded-4xl shadow-[inset_0_0_2px_1px_#ffffff4d] ring-1 ring-black/5  max-lg:w-lg max-lg:max-w-lg">
				<div className="grid grid-cols-1 rounded-4xl p-2 shadow-md shadow-black/5">
					<div className="rounded-3xl bg-white p-10 pb-9 shadow-2xl ring-1 ring-black/5">
						<div className="flex gap-1">
							<div>
								<HeartIconToRating />
							</div>
							<Subheading className={cn(!!data.rating ? "" : "text-neutral-300")}>
								{!!data.rating ? data.rating : "first rate"}
							</Subheading>
						</div>
						<div className="mt-8 flex items-center gap-4">
							<div className="text-5xl font-medium text-gray-950">{data.title}</div>
							<div className="text-sm/5 text-gray-950/75">
								<p>{data.seller}</p>
								<p>{data.brand}</p>
							</div>
						</div>
						<div className="mt-8">
							<div className="text-5xl font-medium text-gray-950">{data.title}</div>
						</div>
						<div className="mt-8">
							<h3 className="text-sm/6 font-medium text-gray-950">Properties:</h3>
							<ul className="mt-3 space-y-3">
								<FeatureItem description={data.city} />
								<FeatureItem description={data.country} />
								<FeatureItem description={data.address} />
							</ul>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
