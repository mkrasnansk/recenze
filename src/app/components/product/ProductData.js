"use client";
import { cn } from "@/lib/utils";
import { Subheading } from "../Text";
import { HeartIconToRating } from "./HeartIconToRating";
import { PlusItem } from "./components/PlusItem";
import { MinusItem } from "./components/MinusItem";
import { useI18n } from "@/locales/client";
import { useEffect, useState } from "react";
import { getTopVotes } from "@/actions/db/votes/getTopVotes";

const BrandContent = ({ data }) => {
	const t = useI18n();
	const [lastThrePros, setLastThrePros] = useState([]);
	const [lastThreDis, setLastThreDis] = useState([]);

	useEffect(() => {
		getTopVotes(data.id).then((res) => {
			setLastThrePros(res.pros);
			setLastThreDis(res.dis);
			console.log(res);
		});
	}, []);

	return (
		<div className=" flex flex-col gap-2">
			<div className=" lg:hidden flex-row items-center gap-4 divide-x divide-dotted divide-neutral-400">
				<div className="text-xl font-bold uppercase  text-gray-950 bg-gradient-to-r from-amber-950 to-amber-600 bg-clip-text text-transparent">
					{data.title}
				</div>
				<div className="pl-4 text-amber-600">{data.seller}</div>
				{data.seller !== data.brand && <div className="pl-4 text-amber-600">{data.brand}</div>}
			</div>
			<ul className="flex gap-1 list-disc mt-4  ">
				<li className="text-base font-semibold text-balance text-gray-950">{data.alias}</li>
				<span className="text-base  text-balance text-gray-950">{t("brand.wrote")}</span>
			</ul>
			<div className="text-base text-balance text-gray-950">{data.subtitle}</div>
			<div className="flex flex-col gap-1 w-full">
				<h3 className=" text-base font-semibold text-center text-gray-950">{t("brand.frequentRatin")}</h3>
				<div className="flex flex-col lg:flex-row mt-1 jusbify-between gap-4 w-full">
					<div className="w-1/2">
						<h3 className="text-sm/6 font-medium text-gray-950 text-center uppercase">
							<span className="text-xs/3 text-neutral-500">{t("brand.likeRating")}</span>
						</h3>
						<div className=" space-y-2">
							{lastThrePros.map((item, index) => {
								return <PlusItem key={index} description={item.title} voteData={item} />;
							})}
						</div>
					</div>
					<div className="w-1/2">
						<h3 className="text-sm/6 font-medium text-gray-950 text-center uppercase">
							<span className="text-xs/3 text-neutral-500">{t("brand.disRating")}</span>
						</h3>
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
