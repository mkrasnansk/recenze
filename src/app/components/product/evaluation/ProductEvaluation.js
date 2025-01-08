"use client";
import React, { useEffect, useState } from "react";
import { Subheading } from "../../Text";
import { useI18n } from "@/locales/client";
import { Title } from "@radix-ui/react-dialog";
import { Button, Input } from "@headlessui/react";
import { CheckBadgeIcon, ShieldExclamationIcon, XMarkIcon } from "@heroicons/react/24/solid";
import { HandThumbUpIcon } from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";
import { ButtonIcon } from "../../ButtonIcon";
import { TextTruncate } from "../../TextTruncate";

const pros = [
	{ id: 1, title: "aaaa awdwa wd wad aw wdawdwdwa wa wadaw w awda wawd wad adw aw wadw wa wadaw ", votes: 4 },
	{ id: 2, title: "bbbb", votes: 3 },
	{ id: 3, title: "cccc", votes: 10 },
	{ id: 4, title: "wwww", votes: 3058 },
];
const dis = [
	{ id: 1, title: "www wdawdwa dwa wad aw wadwdwwd daw wa awdwdddwwddwdwdwd wd wd", votes: 3 },
	{ id: 2, title: "2dcc", votes: 5454 },
	{ id: 3, title: "cccc", votes: 10 },
	{ id: 4, title: "wwww", votes: 3058 },
];

const userCheckDis = [3, 4];
const userCheckPros = [1, 4];

export const ProductEvaluation = ({ id }) => {
	const t = useI18n();
	const [disChecked, setDisChecked] = useState(null);
	const [prosChecked, setProsChecked] = useState(null);

	useEffect(() => {
		setDisChecked(userCheckDis);
		setProsChecked(userCheckPros);
	}, []);

	const handleAddPros = () => {
		console.log("add pros");
	};
	const handleAddDis = () => {
		console.log("add dis");
	};

	return (
		<div className="bg-neutral-200 p-4 rounded-md ">
			<div className="flex flex-col xl:flex-row gap-4 ">
				<div className="xl:w-1/2  xl:mr-4 xl:pr-4">
					<Subheading className="text-neutral-800 flex  gap-2 items-center mb-2">
						{t("evaluation.positive")} <CheckBadgeIcon className="size-5 bg fill-green-600" />
					</Subheading>
					<div className="flex flex-col gap-1 ">
						{pros.map((item) => {
							return (
								<div key={item.id} className=" flex justify-between items-center gap-1 ">
									<div className="relative w-5/6 bg-amber-200 text-balance flex  gap-1 rounded-2xl px-2 ">
										<div className="min-w-2 h-2 mt-2 bg-amber-600/50 rounded-full"></div>
										<TextTruncate size="xl" tooltip>
											{item.title}
										</TextTruncate>
									</div>
									<div>
										<ButtonIcon
											type="button"
											icon="HandThumbUpIcon"
											className={prosChecked?.find((e) => e === item.id) ? "text-green-600" : ""}
											press={() => handleVote(item.id, "pros")}
											iconType={prosChecked?.find((e) => e === item.id) ? "solid" : "outline"}
										/>
									</div>
								</div>
							);
						})}
					</div>
					<div className=" w-fit mt-2 border rounded border-amber-800">
						<Input className="    text-sm" type="text" />
						<Button
							type="button"
							onClick={handleAddDis}
							className="bg-amber-800 border-2 border-amber-800  text-neutral-50 h-full text-sm p-1"
						>
							{t("evaluation.addButton")}
						</Button>
					</div>
				</div>

				<div className="xl:w-1/2">
					<Subheading className="text-neutral-800 flex  gap-2 items-center mb-2">
						{t("evaluation.negative")} <XMarkIcon className="size-5 bg fill-red-600" />
					</Subheading>
					<div className="flex flex-col gap-1 ">
						{dis.map((item) => {
							return (
								<div key={item.id} className=" flex justify-between items-center gap-1 ">
									<div className="relative w-5/6 bg-amber-200 text-balance flex  gap-1 rounded-2xl px-2 ">
										<div className="min-w-2 h-2 mt-2 bg-amber-600/50 rounded-full"></div>
										<TextTruncate size="xl" tooltip>
											{item.title}
										</TextTruncate>
									</div>
									<div>
										<ButtonIcon
											type="button"
											icon="HandThumbUpIcon"
											className={disChecked?.find((e) => e === item.id) ? "text-red-600" : ""}
											press={() => handleVote(item.id, "dis")}
											iconType={disChecked?.find((e) => e === item.id) ? "solid" : "outline"}
										/>
									</div>
								</div>
							);
						})}
					</div>
					<div className=" w-fit mt-2 border rounded border-amber-800">
						<Input className="    text-sm" type="text" />
						<Button
							type="button"
							onClick={handleAddDis}
							className="bg-amber-800 border-2 border-amber-800  text-neutral-50 h-full text-sm p-1"
						>
							{t("evaluation.addButton")}
						</Button>
					</div>
				</div>
			</div>
		</div>
	);
};
