"use client";
import { cn } from "@/lib/utils";
import { Subheading } from "../Text";
import { HeartIconToRating } from "./HeartIconToRating";
import { PlusItem } from "./components/PlusItem";
import { MinusItem } from "./components/MinusItem";
import { useI18n } from "@/locales/client";
import { useEffect, useState } from "react";
import { getTopVotes } from "@/actions/db/votes/getTopVotes";

const Caps = ({ children, className }) => {
	return (
		<div className={cn("text-xs px-3 py-1 rounded-3xl bg-brand-500/80 text-secondary-950", className)}>{children}</div>
	);
};

const BrandContent = ({ data }) => {
	const t = useI18n();
	const [lastThrePros, setLastThrePros] = useState([]);
	const [lastThreDis, setLastThreDis] = useState([]);

	useEffect(() => {
		getTopVotes(data.id).then((res) => {
			setLastThrePros(res.pros);
			setLastThreDis(res.dis);
		});
	}, []);

	return (
		<div className=" flex flex-col gap-2">
			<div className=" lg:hidden flex-row items-center gap-4 divide-x divide-dotted divide-secondary-400">
				<div className="text-xl font-bold uppercase  text-secondary-950 bg-gradient-to-r from-brand-300 via-brand-500 to-brand-300 bg-clip-text text-transparent">
					{data.title}
				</div>
				<div className="pl-4 text-primary-600">{data.seller}</div>
				{data.seller !== data.brand && <div className="pl-4 text-primary-600">{data.brand}</div>}
			</div>
			<ul className="flex gap-1 list-disc mt-4  ">
				<li className="text-base font-semibold text-balance text-secondary-950">
					{!!data.alias ? data.alias : data.firstname}
				</li>
				<span className="text-base  text-balance text-secondary-950">{t("brand.wrote")}</span>
			</ul>
			<div className=" flex flex-row items-center gap-4">
				{data.brand && <Caps>{data.brand}</Caps>}
				{data.seller && <Caps>{data.seller}</Caps>}
				{data.country && <Caps>{data.country}</Caps>}
				{data.city && <Caps>{data.city}</Caps>}
			</div>
			<div className="text-base text-balance text-secondary-950">{data.subtitle}</div>
			<div className=" flex flex-row items-center gap-4">
				{data.address && (
					<Caps className="text-primary-50 hover:text-primary-700 ">
						<a target="_blank" href={data.address} rel="noopener noreferrer">
							{data.address}
						</a>
					</Caps>
				)}
			</div>

			<ul className="flex gap-1 list-disc mt-4  ">
				<li className="text-base font-semibold text-balance text-secondary-950">{t("brand.frequentRatin")}</li>
			</ul>
			<div className="flex flex-col gap-1 w-full">
				<div className="flex flex-col lg:flex-row mt-1 jusbify-between gap-4 w-full">
					<div className="w-full lg:w-1/2">
						<div className=" space-y-2">
							{lastThrePros.map((item, index) => {
								return <PlusItem key={index} description={item.title} voteData={item} />;
							})}
						</div>
					</div>
					<div className="w-full lg:w-1/2">
						<div className=" space-y-2">
							{lastThreDis.map((item, index) => {
								return <MinusItem key={index} description={item.title} voteData={item} />;
							})}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export const ProductData = ({ data }) => {
	return (
		<div className="py-4 px-2">
			<div className="hidden lg:block">
				<HeartIconToRating data={data} />
			</div>
			<BrandContent data={data} />
		</div>
	);
};
