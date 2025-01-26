"use client";
import { removeCommentActions } from "@/actions/comments/removeCommentActions";
import { cn } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import { handleOpenNotification, handleTemplateNotification } from "@/store/features/notification/notificationSlice";
import dayjs from "dayjs";
import { useSession } from "next-auth/react";
import { useDispatch } from "react-redux";
import { ButtonIcon } from "../../../ButtonIcon";
import { AddCommentUnautorized, RemoveCommentAutorized } from "../../../notifications/AddCommentUnautorized";
import { SubCommentItems } from "./SubCommentItems";
import { useEffect, useState } from "react";
import { addCommentReActions } from "@/actions/comments/addCommentReActions";
import { CheckBadgeIcon } from "@heroicons/react/20/solid";

export const CommentItem = ({ comment, reactions, parent, setParent, subComments, mutate, allowed }) => {
	const dispatch = useDispatch();
	const t = useI18n();
	const { data: session, status } = useSession();
	const [reactionType, setReactionType] = useState(null);
	const [countVotes, setCountVotes] = useState(0);
	const [greenFlag, setGreenFlag] = useState(false);

	useEffect(() => {
		const currentReaction = !!session ? reactions.find((e) => e.reactionUserId === session.id) : null;

		if (!!reactions.length) {
			if (!!currentReaction) {
				setReactionType(currentReaction.reactionType);
				setCountVotes(currentReaction.totalReactions);
			} else {
				setCountVotes(reactions[0].totalReactions);
			}

			const dis = reactions.filter((e) => e.reactionType === "dislike");
			const like = reactions.filter((e) => e.reactionType === "like");

			setGreenFlag(like > dis);
		}
	}, []);

	const handleLikeToggler = (type) => {
		addCommentReActions({ commentId: comment.commentId, productId: comment.productId, reactionType: type }).then(
			(e) => {
				if (e.status === 200) {
					setReactionType(type);
				}
			}
		);
	};

	const handleRemoveMainComment = (id) => {
		removeCommentActions(id).then((e) => {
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
				<div className="absolute -left-2 border-l-2 border-primary-600 h-10 "></div>
			)}
			<div
				className={cn(
					" bg-secondary-600 z-10 p-2 rounded-full w-fit w-10 h-10 flex items-center justify-center ",
					parent?.commentId === comment.commentId ? "bg-primary-600" : ""
				)}
			>
				{greenFlag && (
					<div className="absolute -top-3 -left-3">
						<CheckBadgeIcon className="size-7   fill-green-600" />
					</div>
				)}
				<div className="uppercase text-secondary-50  ">
					{!!comment.alias ? comment.alias?.slice(0, 1) : comment.firstname?.slice(0, 1)}
					{!!comment.alias ? comment.alias?.slice(-1) : comment.firstname?.slice(-1)}
				</div>
			</div>
			<div className="flex flex-col">
				<div className="flex flex-col md:flex-row gap-1 items-center">
					<div>{!!comment.alias ? comment.alias : comment.firstname}</div>
					<div className="text-xs/3 text-secondary-500 ">{dayjs(comment.created_at).format("DD. MM. YYYY HH:mm")}</div>
					{!!session && (
						<div className="flex gap-1">
							<ButtonIcon
								icon="HandThumbUpIcon"
								type="button"
								press={() => handleLikeToggler(reactionType === "like" ? null : "like")}
								className={cn("bg-secondary-300 px-2 py-1 text-xs", reactionType === "like" ? "text-green-600" : "")}
								iconType={reactionType === "like" ? "solid" : "outline"}
							>
								<div className="hidden lg:block">{t("comments.like")}</div>
							</ButtonIcon>
							<ButtonIcon
								icon="HandThumbDownIcon"
								type="button"
								press={() => handleLikeToggler(reactionType === "dislike" ? null : "dislike")}
								className={cn("bg-secondary-300 px-2 py-1 text-xs", reactionType === "dislike" ? "text-red-600" : "")}
								iconType={reactionType === "dislike" ? "solid" : "outline"}
							>
								<div className="hidden lg:block">{t("comments.dislike")}</div>
							</ButtonIcon>
							{allowed && (
								<ButtonIcon
									icon="ArrowTurnDownRightIcon"
									type="button"
									press={() => setParent(comment)}
									className="bg-secondary-300 px-2 py-1 text-xs"
								>
									<div className="hidden md:block">{t("comments.replyButton")}</div>
								</ButtonIcon>
							)}
						</div>
					)}
					{comment.userId === session?.id && (
						<ButtonIcon
							icon="TrashIcon"
							type="button"
							press={() => handleRemoveMainComment(comment.commentId)}
							className="bg-secondary-300 px-2 py-1 text-xs"
						/>
					)}
					<div className="border border-secondary-300 text-secondary-500 px-2 py-1.5 text-xs">
						{t("comments.votesCount")}: <span className="font-semibold"> {countVotes}</span>
					</div>
				</div>
				<div className="flex gap-1  mb-2">
					<div className="size-2 border-b mt-1.5 border-secondary-400  "></div>
					<div className="text-balance text-secondary-700 italic font-light ml-1">{comment.message}</div>
				</div>
				<SubCommentItems subComments={subComments} mutate={mutate} />
			</div>
		</div>
	);
};
