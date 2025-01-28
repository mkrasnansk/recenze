"use client";
import React, { useEffect, useState } from "react";
import { Subheading } from "../../Text";
import { useI18n } from "@/locales/client";
import { Title } from "@radix-ui/react-dialog";
import { Button, Input } from "@headlessui/react";
import { CheckBadgeIcon, ShieldExclamationIcon, TrashIcon, XMarkIcon } from "@heroicons/react/24/solid";
import { HandThumbUpIcon } from "@heroicons/react/24/outline";
import { cn, fetcher } from "@/lib/utils";
import { ButtonIcon } from "../../ButtonIcon";
import { TextTruncate } from "../../TextTruncate";
import { addVoteTitle } from "@/actions/db/votes/InsertVote";
import { AddFavoriteUnautorized } from "../../notifications/AddFavoriteUnautorized";
import { useDispatch } from "react-redux";
import { handleOpenNotification, handleTemplateNotification } from "@/store/features/notification/notificationSlice";
import { AddVotesUnautorized } from "../../notifications/AddVotesUnautorized";
import { getProductVotes } from "@/actions/db/votes/getProductVotes";
import { deleteVoteDis } from "@/actions/db/votes/dis/deleteVoteDis";
import { addVoteDis } from "@/actions/db/votes/dis/InsertVoteDis";
import { deleteVotePros } from "@/actions/db/votes/pros/deleteVotePros";
import { addVotePros } from "@/actions/db/votes/pros/InsertVotePros";
import useSWR from "swr";
import { EvaluationLoadingSceleton } from "./components/EvaluationLoadingSceleton";
import { deleteVoteTitle } from "@/actions/db/votes/deleteVoteTitle";
import { useSession } from "next-auth/react";

// const dis = [

export const ProductEvaluation = ({ id, allowed }) => {
	const t = useI18n();
	const dispatch = useDispatch();
	const { data: session, status } = useSession();

	const [disChecked, setDisChecked] = useState([]);
	const [prosChecked, setProsChecked] = useState([]);
	const [prosState, setProsState] = useState("");
	const [disState, setDisState] = useState("");
	const [pros, setPros] = useState([]);
	const [dis, setDis] = useState([]);

	const { data, error, isLoading, mutate, isValidating } = useSWR(`/api/evaluation/${id}`, fetcher, {
		revalidateIfStale: false,
		revalidateOnFocus: false,
		revalidateOnReconnect: false,
	});

	useEffect(() => {
		mutate();
		setPros(!!data?.pros ? data?.pros : []);
		setDis(!!data?.dis ? data?.dis : []);

		setDisChecked(!!data?.dis ? data.dis.map((e) => (!!e.voteDis ? e.voteDis : 0)) : []);
		setProsChecked(!!data?.pros ? data.pros.map((e) => (!!e.votePros ? e.votePros : 0)) : []);
	}, [data]);

	const resUnauthorized = (res) => {
		if (res.message === "Unauthorized") {
			dispatch(handleTemplateNotification(() => <AddVotesUnautorized />));
			dispatch(handleOpenNotification(true));
		}
	};

	const handleRoleFunctionDel = (id, type) => {
		deleteVoteTitle({ voteId: id, vote_type: type }).then((res) => {
			resUnauthorized(res);
			mutate();
		});
	};

	const handleAddPros = () => {
		if (!prosState) return;

		addVoteTitle({ productId: id, title: prosState, vote_type: 1 }).then((res) => {
			resUnauthorized(res);
			mutate();
			setProsState("");
		});
	};
	const handleAddDis = () => {
		if (!disState) return;
		addVoteTitle({ productId: id, title: disState, vote_type: 0 }).then((res) => {
			resUnauthorized(res);
			mutate();
			setDisState("");
		});
	};

	const handleVote = (id, type) => {
		if (type === 1) {
			if (prosChecked?.find((e) => e === id)) {
				deleteVotePros(id).then((res) => {
					if (res.status !== 200) {
						resUnauthorized(res);
					} else {
						setProsChecked(prosChecked.filter((e) => e !== id));
					}
				});
			} else {
				addVotePros(id).then((res) => {
					if (res.status !== 200) {
						resUnauthorized(res);
					} else {
						setProsChecked([...prosChecked, id]);
					}
				});
			}
		} else {
			if (disChecked?.find((e) => e === id)) {
				deleteVoteDis(id).then((res) => {
					if (res.status !== 200) {
						resUnauthorized(res);
					} else {
						setDisChecked(disChecked.filter((e) => e !== id));
					}
				});
			} else {
				addVoteDis(id).then((res) => {
					if (res.status !== 200) {
						resUnauthorized(res);
					} else {
						setDisChecked([...disChecked, id]);
					}
				});
			}
		}
	};

	if (isLoading) return <EvaluationLoadingSceleton />;

	return (
		<div className="bg-secondary-200 p-4 rounded-md ">
			<div className="flex flex-col xl:flex-row gap-4 py-4 px-2">
				<div className="xl:w-1/2  xl:mr-4 xl:pr-4   ">
					<Subheading className=" flex  gap-2 items-center mb-2">
						{t("evaluation.positive")} <CheckBadgeIcon className="size-5 bg fill-green-600" />
					</Subheading>
					<div className="flex flex-col gap-1 max-h-[200px] min-h-[100px] overflow-y-auto">
						{!!pros.length ? (
							pros.map((item, idx) => {
								return (
									<div key={item.id} className=" flex justify-between items-center gap-1 pe-2 ">
										<div className="relative w-5/6 bg-secondary-300 text-balance flex items-center  gap-1 rounded-2xl px-2 ">
											<div className="min-w-2 h-2  bg-green-600 rounded-full"></div>
											<TextTruncate size="xl" tooltip direction={idx > 2 ? "right" : "bottomright"}>
												{item.title}
											</TextTruncate>
										</div>
										{session?.userrole === "admin" && (
											<div>
												<ButtonIcon
													type="button"
													icon="TrashIcon"
													className="text-secondary-500"
													press={() => handleRoleFunctionDel(item.id, 1)}
												/>
											</div>
										)}
										<div>
											<ButtonIcon
												type="button"
												icon="HandThumbUpIcon"
												className={prosChecked?.find((e) => e === item.id) ? "text-green-600" : ""}
												press={() => handleVote(item.id, 1)}
												iconType={prosChecked?.find((e) => e === item.id) ? "solid" : "outline"}
											/>
										</div>
									</div>
								);
							})
						) : (
							<div className="text-secondary-500 text-sm">{t("evaluation.noPros")}</div>
						)}
					</div>
					{allowed && (
						<div className="w-full flex flex-row mt-2 border rounded border-secondary-600">
							<div className="w-4/5 relative">
								<Input
									className=" w-full  text-sm pr-12"
									type="text"
									value={prosState}
									onChange={(e) => e.target.value.length < 255 && setProsState(e.target.value)}
								/>
								<div className="absolute right-1 bottom-2 text-xxs">{prosState.length} / 255</div>
							</div>
							<div className="w-1/5">
								<Button
									type="button"
									onClick={handleAddPros}
									className="w-full bg-secondary-600 border-2 border-secondary-600  text-green-100 h-full text-xs p-1 uppercase"
								>
									{t("evaluation.addButton")}
								</Button>
							</div>
						</div>
					)}
				</div>
				<div className="xl:hidden w-full border-b-2 border-secondary-50 my-4"></div>
				<div className="xl:w-1/2">
					<Subheading className="text-secondary-800 flex  gap-2 items-center mb-2">
						{t("evaluation.negative")} <XMarkIcon className="size-5 bg fill-red-600" />
					</Subheading>

					<div className="flex flex-col gap-1 max-h-[200px] min-h-[100px]  overflow-y-auto">
						{!!dis.length ? (
							dis.map((item, idx) => {
								return (
									<div key={item.id} className=" flex justify-between items-center gap-1 pe-2 ">
										<div className="relative w-5/6 bg-secondary-300 text-balance flex items-center gap-1 rounded-2xl px-2 ">
											<div className="min-w-2 h-2  bg-red-600 rounded-full"></div>
											<TextTruncate size="xl" tooltip direction={idx > 2 ? "right" : "bottomright"}>
												{item.title}
											</TextTruncate>
										</div>
										{session?.userrole === "admin" && (
											<div>
												<ButtonIcon
													type="button"
													icon="TrashIcon"
													className="text-secondary-500"
													press={() => handleRoleFunctionDel(item.id, 0)}
												/>
											</div>
										)}
										<div>
											<ButtonIcon
												type="button"
												icon="HandThumbUpIcon"
												className={disChecked?.find((e) => e === item.id) ? "text-red-600" : ""}
												press={() => handleVote(item.id, 0)}
												iconType={disChecked?.find((e) => e === item.id) ? "solid" : "outline"}
											/>
										</div>
									</div>
								);
							})
						) : (
							<div className="text-secondary-500 text-sm">{t("evaluation.noDis")}</div>
						)}
					</div>

					{allowed && (
						<div className="w-full flex flex-row mt-2 border rounded border-secondary-600">
							<div className="w-4/5 relative ">
								<Input
									className="  w-full  text-sm pr-12"
									type="text"
									value={disState}
									onChange={(e) => e.target.value.length < 255 && setDisState(e.target.value)}
								/>
								<div className="absolute right-1 bottom-2 text-xxs">{disState.length} / 255</div>
							</div>
							<div className="w-1/5">
								<Button
									type="button"
									onClick={handleAddDis}
									className="w-full bg-secondary-600 border-2 border-secondary-600  text-red-50 h-full text-xs p-1 uppercase"
								>
									{t("evaluation.addButton")}
								</Button>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
};
