"use client";
import Loading from "@/app/[locale]/loading";
import { fetcher } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import React, { useState } from "react";
import useSWR from "swr";
import { ButtonIcon } from "../ButtonIcon";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { addCommentActions } from "@/actions/comments/addCommentActions";
import dayjs from "dayjs";
import { CommentItem } from "./components/CommentItem";

export const ProductComments = ({ id }) => {
	const t = useI18n();
	const [message, setMessage] = useState("");
	const { data, error, isLoading, mutate } = useSWR(`/api/comments/${id}`, fetcher);

	const handleAddComment = () => {
		// productId, message, reactionToUserId, parentCommentId
		if (message.trim() === "") {
			console.log("empty");

			return;
		}
		addCommentActions({ productId: id, message, reactionToUserId: null, parentCommentId: null }).then((e) => {
			console.log(e);
			if (e.status === 200) {
				mutate();
			}
		});
	};

	if (isLoading) {
		return <Loading />;
	}
	console.log(data);

	return (
		<div className="p-4">
			<div className="bg-neutral-200 p-4 rounded-md flex flex-col">
				<div className="relative flex flex-col gap-1">
					<textarea
						className="block w-full rounded py-1.5  shadow-sm  text-sm border border-neutral-500 bg-neutral-100 "
						type="text"
						name="message"
						id="message"
						rows="2"
						placeholder={t("comments.placeholder")}
						onChange={(e) => setMessage(e.target.value)}
						value={message}
					/>
					<div className="flex justify-end">
						<ButtonIcon
							type="button"
							press={handleAddComment}
							icon="PaperAirplaneIcon"
							name={t("comments.sendButton")}
							rightSide
							iconType="solid"
							iconClass="size-4 "
							className=" px-3 py-2 rounded bg-neutral-600 text-neutral-50"
						></ButtonIcon>
					</div>
				</div>
				<div className="flex gap-4 items-center mb-4">
					<div className="text-xl font-semibold">{t("comments.title")}</div>
					<div className="bg-amber-600 py-1.5 px-3 text-neutral-50 rounded">{data.length}</div>
				</div>
				<div className="flex flex-col gap-2">
					{data.map((comment, index) => {
						return (
							<div
								key={index}
								className="odd:border-b odd:border-amber-500/30 even:border-b even:border-neutral-100 px-3 py-2 rounded "
							>
								<CommentItem comment={comment} />
							</div>
						);
					})}
				</div>
			</div>
		</div>
	);
};
