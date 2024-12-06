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
		<div className="-m-2 grid grid-cols-1 rounded-4xl shadow-[inset_0_0_2px_1px_#ffffff4d] ring-1 ring-black/5 max-lg:mx-auto max-lg:w-full max-lg:max-w-md">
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
		<div className="relative md:rounded-3xl bg-white  lg:shadow-2xl ring-1 ring-black/5">
			<div className="hidden lg:block absolute top-6 left-6 z-40">
				<Subheading>cover image</Subheading>
			</div>
			{!!rating && (
				<div className="absolute top-6 left-6 z-40 lg:hidden">
					<HeartIconToRating id={data.id} data={data.rating} />
				</div>
			)}
			<div className="absolute top-6 right-6 z-40 lg:hidden">
				<BackButton />
			</div>
			<div className="w-full lg:h-[500px] ">
				{!!cover ? (
					<div className="lg:w-[500px] lg:h-[500px]  ">
						<ImageWrapper
							src={cover}
							alt={"cover image"}
							h={500}
							w={500}
							className=" md:rounded-xl  filter saturate-50  hover:saturate-0 transition delay-100 ease-out border border-neutral-300 "
						/>
					</div>
				) : (
					<div className="w-[500px] h-[500px]  md:rounded-xl bg-neutral-200  flex items-center justify-center ">
						<PhotoIcon className="size-14 text-neutral-300 " />
					</div>
				)}
			</div>
		</div>
	);
};
