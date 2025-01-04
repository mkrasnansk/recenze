"use client";
import dayjs from "dayjs";
import React from "react";
import { ButtonIcon } from "../../ButtonIcon";
import { useI18n } from "@/locales/client";
import { ArrowTurnDownRightIcon } from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";
import { SubCommentItems } from "./SubCommentItems";

export const CommentItem = ({ comment, parent, setParent, subComments }) => {
	const t = useI18n();

	return (
		<div className="flex gap-2 items-baseline relative">
			{parent?.commentId === comment.commentId && (
				<div className="absolute -left-2 border-l-2 border-amber-600 h-10 "></div>
			)}
			<div
				className={cn(
					" bg-neutral-600 z-10 p-2 rounded-full w-fit",
					parent?.commentId === comment.commentId ? "bg-amber-600" : ""
				)}
			>
				<div className="uppercase text-neutral-50  ">
					{comment.alias.slice(0, 1)}
					{comment.alias.slice(-1)}
				</div>
			</div>
			<div className="flex flex-col">
				<div className="flex gap-1 items-center">
					<div>{comment.alias}</div>
					<div className="text-xs/3 text-neutral-500 ">{dayjs(comment.created_at).format("DD. MM. YYYY HH:mm")}</div>
					<ButtonIcon
						icon="ArrowTurnDownRightIcon"
						name={t("comments.replyButton")}
						type="button"
						press={() => setParent(comment)}
						className="bg-neutral-300 px-2 py-1 text-xs"
					/>
				</div>
				<div className="text-balance text-neutral-700 italic font-light">{comment.message}</div>
				<SubCommentItems subComments={subComments} />
			</div>
		</div>
	);
};
