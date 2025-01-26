"use client";
import { cn } from "@/lib/utils";
import { ArrowTurnLeftUpIcon, ArrowTurnUpLeftIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import dayjs from "dayjs";
import { useSession } from "next-auth/react";
import React from "react";
import { ButtonIcon } from "../../../ButtonIcon";
import { removeCommentActions } from "@/actions/comments/removeCommentActions";
import { AddCommentUnautorized, RemoveCommentAutorized } from "../../../notifications/AddCommentUnautorized";
import { useDispatch } from "react-redux";
import { handleOpenNotification, handleTemplateNotification } from "@/store/features/notification/notificationSlice";

export const SubCommentItems = ({ subComments, mutate }) => {
	const dispatch = useDispatch();
	const { data: session, status } = useSession();

	const handleRemoveSubComment = (id) => {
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

	if (!subComments.length) {
		return;
	}

	return (
		<div className="ms-6 ">
			{subComments.map((sub, index) => {
				return (
					<div key={sub.commentId} className="relative">
						{index === 0 && (
							<div className="absolute -left-[50px] -top-1">
								<div className="h-[20px] w-[35px] border border-r-0 border-t-0 border-primary-600 bg-secondary-200" />
							</div>
						)}
						<div className={cn("flex flex-col", "  border-l pl-4 -ml-4 border-primary-600")}>
							<div className="flex flex-col md:flex-row gap-1 items-center">
								<div className="size-4 bg-primary-600 rounded-full"></div>
								<div className="text-primary-600">{sub.alias}</div>
								<div className="hidden md:block text-xs/3 text-secondary-500 ">{dayjs(sub.created_at).format("DD. MM. YYYY HH:mm")}</div>
								{sub.userId === session?.id && (
									<div className="bg-secondary-300/50 p-1">
										<ButtonIcon
											icon="TrashIcon"
											type="button"
											press={() => handleRemoveSubComment(sub.commentId)}
											className="size-4 "
										/>
									</div>
								)}
							</div>
							<div className="flex gap-1  mb-2">
								<div className="size-2 border-b mt-1.5 border-secondary-400  "></div>
								<div className="text-balance text-secondary-700 italic font-light max-w-[500px] ml-2">{sub.message}</div>
							</div>
						</div>
					</div>
				);
			})}
		</div>
	);
};
