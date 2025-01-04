import React from "react";
import { ImageWrapper } from "../ImageWrapper";
import { PhotoIcon, PlusIcon } from "@heroicons/react/24/outline";
import { Subheading } from "../Text";
import { Button } from "@headlessui/react";
import { HeartIconToRating } from "./HeartIconToRating";
import { BackButton } from "../layout/BackButton";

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

function PricingCard({ tier }) {
	return (
		<div className="-m-2 grid grid-cols-1 rounded-4xl shadow-[inset_0_0_2px_1px_#ffffff4d] ring-1 ring-black/5 max-md:mx-auto max-md:w-full max-md:max-w-md">
			<div className="grid grid-cols-1 rounded-4xl p-2 shadow shadow-black/5">
				<div className="rounded-3xl bg-white p-10 pb-9 shadow-2xl ring-1 ring-black/5">
					<Subheading>{tier.name}</Subheading>
					<p className="mt-2 text-sm/6 text-gray-950/75">{tier.description}</p>
					<div className="mt-8 flex items-center gap-4">
						<div className="text-5xl font-medium text-gray-950">${tier.priceMonthly}</div>
						<div className="text-sm/5 text-gray-950/75">
							<p>USD</p>
							<p>per month</p>
						</div>
					</div>
					<div className="mt-8">
						<Button href={tier.href}>Start a free trial</Button>
					</div>
					<div className="mt-8">
						<h3 className="text-sm/6 font-medium text-gray-950">Start selling with:</h3>
						<ul className="mt-3 space-y-3">
							{tier.highlights.map((props, featureIndex) => (
								<FeatureItem key={featureIndex} {...props} />
							))}
						</ul>
					</div>
				</div>
			</div>
		</div>
	);
}
export const Cover = ({ cover, data, rating }) => {
	return (
		<div className="relative  bg-white  ring-1 ring-black/5">
			<div className="hidden md:block absolute top-6 left-6 z-40">
				<Subheading>cover image</Subheading>
			</div>
			{!!rating && (
				<div className="absolute bg-white/55 ps-10   p-8 rounded-ee-3xl md:hidden">
					<div className="absolute top-6 left-6 z-40 ">
						<HeartIconToRating data={data} />
					</div>
				</div>
			)}
			<div className="absolute bg-white/55 pe-9 right-0  p-8 rounded-es-3xl md:hidden">
				<div className="absolute top-6 right-6 z-40 md:hidden">
					<BackButton classIcon="text-black font-bold size-5 " className="bg-transparent p-0" />
				</div>
			</div>
			<div className="w-full  rounded-md">
				{!!cover ? (
					<div className=" ">
						<ImageWrapper src={cover} alt={"cover image"} h={500} w={500} className="rounded-md   max-h-[500px]" />
					</div>
				) : (
					<div className=" min-h-[200px]   md:w-[500px] md:h-[500px] rounded-md  bg-neutral-200  flex items-center justify-center ">
						<PhotoIcon className="size-14 text-neutral-300 " />
					</div>
				)}
			</div>
		</div>
	);
};
