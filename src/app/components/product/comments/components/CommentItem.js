"use client";
import dayjs from "dayjs";
import React from "react";
import { ButtonIcon } from "../../../ButtonIcon";
import { useI18n } from "@/locales/client";
import { ArrowTurnDownRightIcon } from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";
import { SubCommentItems } from "./SubCommentItems";
import { useSession } from "next-auth/react";
import { useDispatch } from "react-redux";
import { removeCommentActions } from "@/actions/comments/removeCommentActions";
import { handleOpenNotification, handleTemplateNotification } from "@/store/features/notification/notificationSlice";
import { AddCommentUnautorized, RemoveCommentAutorized } from "../../../notifications/AddCommentUnautorized";

export const CommentItem = ({ comment, parent, setParent, subComments, mutate }) => {
	const dispatch = useDispatch();
	const t = useI18n();
	const { data: session, status } = useSession();

	const handleRemoveMainComment = (id) => {
		console.log(id);
		removeCommentActions(id).then((e) => {
			console.log(e, "RESS DELETE");

			if (e.message === "Unauthorized") {
				dispatch(handleTemplateNotification(() => <AddCommentUnautorized />));
				dispatch(handleOpenNotification(true));
			}
			if (e.status === 200) {
				dispatch(handleTemplateNotification(() => <RemoveCommentAutorized />));
				dispatch(handleOpenNotification(true));
				mutate();
			}
		});
	};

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
					{!!session && (
						<ButtonIcon
							icon="ArrowTurnDownRightIcon"
							name={t("comments.replyButton")}
							type="button"
							press={() => setParent(comment)}
							className="bg-neutral-300 px-2 py-1 text-xs"
						/>
					)}
					{comment.userId === session?.id && (
						<ButtonIcon
							icon="TrashIcon"
							type="button"
							press={() => handleRemoveMainComment(comment.commentId)}
							className="bg-neutral-300 px-2 py-1 text-xs"
						/>
					)}
				</div>
				<div className="flex gap-1  mb-2">
					<div className="size-2 border-b mt-1.5 border-neutral-400  "></div>
					<div className="text-balance text-neutral-700 italic font-light ml-1">{comment.message}</div>
				</div>
				<SubCommentItems subComments={subComments} mutate={mutate} />
			</div>
		</div>
	);
};
