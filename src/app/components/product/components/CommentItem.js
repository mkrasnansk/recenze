"use client";
import dayjs from "dayjs";
import React from "react";
import { ButtonIcon } from "../../ButtonIcon";
import { useI18n } from "@/locales/client";
import { ArrowTurnDownRightIcon } from "@heroicons/react/24/outline";

export const CommentItem = ({ comment }) => {
	const t = useI18n();
	return (
		<div className="flex gap-2 items-baseline">
			<div className=" bg-neutral-600 p-2 rounded-full w-fit">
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
						className="bg-neutral-300 px-2 py-1 text-xs"
					/>
				</div>
				<div className="text-balance text-neutral-700 italic font-light">{comment.message}</div>
			</div>
		</div>
	);
};
