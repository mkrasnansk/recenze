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
import { addVoteTitle } from "@/actions/db/votes/InsertVote";
import { AddFavoriteUnautorized } from "../../notifications/AddFavoriteUnautorized";
import { useDispatch } from "react-redux";
import { handleOpenNotification, handleTemplateNotification } from "@/store/features/notification/notificationSlice";
import { AddVotesUnautorized } from "../../notifications/AddVotesUnautorized";

const pros = [
	{ id: 1, title: "Great battery life and performance", votes: 4, productId: 73 },
	{
		id: 2,
		title: "Limited compatibility with older devices and difficult to repair if damaged",
		votes: 3,
		productId: 73,
	},
	{ id: 3, title: "Excellent build quality and design", votes: 10, productId: 73 },
	{
		id: 4,
		title: "The screen is very bright and clear, making it easy to use even in direct sunlight",
		votes: 3058,
		productId: 73,
	},
	{
		id: 5,
		title: "Fast charging capabilities and long-lasting battery",
		votes: 3058,
		productId: 73,
	},
];

const dis = [
	{ id: 1, title: "The software has some bugs that need to be fixed", votes: 3, productId: 73 },
	{ id: 2, title: "The device is a bit heavy and bulky", votes: 5454, productId: 73 },
	{
		id: 3,
		title: "Limited compatibility with certain apps and services",
		votes: 10,
		productId: 73,
	},
	{
		id: 4,
		title: "The camera quality is not as good as expected, especially in low light conditions",
		votes: 3058,
		productId: 73,
	},
	{
		id: 5,
		title: "The device tends to overheat during heavy usage",
		votes: 245,
		productId: 73,
	},
	{
		id: 6,
		title: "The device tends to overheat during heavy usage",
		votes: 245,
		productId: 73,
	},
	{
		id: 7,
		title: "The device tends to overheat during heavy usage",
		votes: 245,
		productId: 73,
	},
];

const userCheckDis = [3, 4];
const userCheckPros = [1, 4];

export const ProductEvaluation = ({ id }) => {
	const t = useI18n();
	const dispatch = useDispatch();
	const [disChecked, setDisChecked] = useState(null);
	const [prosChecked, setProsChecked] = useState(null);
	const [prosState, setProsState] = useState("");
	const [disState, setDisState] = useState("");

	useEffect(() => {
		setDisChecked(userCheckDis);
		setProsChecked(userCheckPros);
	}, []);

	const handleAddPros = () => {
		addVoteTitle({ productId: id, title: prosState, vote_type: 1 }).then((res) => {
			console.log(res);
			if (res.message === "Unauthorized") {
				dispatch(handleTemplateNotification(() => <AddVotesUnautorized />));
				dispatch(handleOpenNotification(true));
			}
		});
		console.log("add pros");
	};
	const handleAddDis = () => {
		addVoteTitle({ productId: id, title: disState, vote_type: 0 }).then((res) => {
			console.log(res);
			if (res.message === "Unauthorized") {
				dispatch(handleTemplateNotification(() => <AddVotesUnautorized />));
				dispatch(handleOpenNotification(true));
			}
		});
		console.log("add dis");
	};

	const handleVote = (id, type) => {
		if (type === "pros") {
			if (prosChecked?.find((e) => e === id)) {
				setProsChecked(prosChecked.filter((e) => e !== id));
			} else {
				setProsChecked([...prosChecked, id]);
			}
		} else {
			if (disChecked?.find((e) => e === id)) {
				setDisChecked(disChecked.filter((e) => e !== id));
			} else {
				setDisChecked([...disChecked, id]);
			}
		}
	};

	return (
		<div className="bg-neutral-200 p-4 rounded-md ">
			<div className="flex flex-col xl:flex-row gap-4 ">
				<div className="xl:w-1/2  xl:mr-4 xl:pr-4">
					<Subheading className="text-neutral-800 flex  gap-2 items-center mb-2">
						{t("evaluation.positive")} <CheckBadgeIcon className="size-5 bg fill-green-600" />
					</Subheading>
					<div className="flex flex-col gap-1 max-h-[200px] overflow-y-auto">
						{pros.map((item, idx) => {
							return (
								<div key={item.id} className=" flex justify-between items-center gap-1 pe-2 ">
									<div className="relative w-5/6 bg-neutral-300 text-balance flex  gap-1 rounded-2xl px-2 ">
										<div className="min-w-2 h-2 mt-2 bg-green-600 rounded-full"></div>
										<TextTruncate size="xl" tooltip direction={idx > 2 ? "right" : "bottomright"}>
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
					<div className="w-full flex flex-row mt-2 border rounded border-neutral-600">
						<div className="w-4/5 ">
							<Input
								className=" w-full  text-sm"
								type="text"
								value={prosState}
								onChange={(e) => setProsState(e.target.value)}
							/>
						</div>
						<div className="w-1/5">
							<Button
								type="button"
								onClick={handleAddPros}
								className="w-full bg-neutral-600 border-2 border-neutral-600  text-green-100 h-full text-xs p-1 uppercase"
							>
								{t("evaluation.addButton")}
							</Button>
						</div>
					</div>
				</div>

				<div className="xl:w-1/2">
					<Subheading className="text-neutral-800 flex  gap-2 items-center mb-2">
						{t("evaluation.negative")} <XMarkIcon className="size-5 bg fill-red-600" />
					</Subheading>

					<div className="flex flex-col gap-1 max-h-[200px] overflow-y-auto" style={{}}>
						{dis.map((item, idx) => {
							return (
								<div key={item.id} className=" flex justify-between items-center gap-1 pe-2 ">
									<div className="relative w-5/6 bg-neutral-300 text-balance flex  gap-1 rounded-2xl px-2 ">
										<div className="min-w-2 h-2 mt-2 bg-red-600 rounded-full"></div>
										<TextTruncate size="xl" tooltip direction={idx > 2 ? "right" : "bottomright"}>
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

					<div className="w-full flex flex-row mt-2 border rounded border-neutral-600">
						<div className="w-4/5 ">
							<Input
								className="  w-full  text-sm"
								type="text"
								value={disState}
								onChange={(e) => setDisState(e.target.value)}
							/>
						</div>
						<div className="w-1/5">
							<Button
								type="button"
								onClick={handleAddDis}
								className="w-full bg-neutral-600 border-2 border-neutral-600  text-red-50 h-full text-xs p-1 uppercase"
							>
								{t("evaluation.addButton")}
							</Button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
