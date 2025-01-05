"use client";
import React, { useEffect, useState } from "react";
import { CommentItem } from "./CommentItem";
import Loading from "@/app/[locale]/loading";
import { useI18n } from "@/locales/client";

const Sceleton = () => {
	return (
		<div className="flex gap-2 items-center">
			<div className="h-20">
				<div className=" bg-neutral-500 p-2 rounded-full w-fit">
					<div className="uppercase text-neutral-50 size-7 "></div>
				</div>
			</div>
			<div className="flex flex-col gap-1 ">
				<div className="flex gap-1 items-center">
					<div className="bg-neutral-400 w-[100px] h-5"></div>
					<div className="text-xs/3 bg-neutral-400 w-[50px] h-4"></div>
				</div>
				<div className="text-balance bg-neutral-600 w-[500px] h-4"></div>
				<div className="text-balance bg-neutral-600 w-[300px] h-4"></div>
			</div>
		</div>
	);
};

export const CommentsList = ({ data, loading, parent, setParent, mutate }) => {
	const t = useI18n();

	const [mainComments, setMainComments] = useState([]);
	const [subComments, setSubComments] = useState([]);

	useEffect(() => {
		if (data) {
			const main = data.filter((e) => !e.parentCommentId);
			const sub = data.filter((e) => e.parentCommentId);
			setMainComments(main);
			setSubComments(sub);
		}
	}, [data]);

	if (loading) {
		return (
			<>
				<div className="flex gap-4 items-center mb-4">
					<div className="text-xl font-semibold">{t("comments.title")}</div>
					<div className="bg-neutral-600 py-1.5 px-3 size-9 text-neutral-50 rounded animate-pulse"></div>
				</div>
				<div className="flex flex-col gap-2 ">
					{[1, 2, 3].map((comment, index) => {
						return (
							<div
								key={index}
								className="animate-pulse odd:border-b odd:border-amber-500/30 even:border-b even:border-neutral-100 px-3 py-2 rounded "
							>
								<Sceleton />
							</div>
						);
					})}
				</div>
			</>
		);
	}

	return (
		<>
			<div className="flex gap-4 items-center mb-4">
				<div className="text-xl font-semibold">{t("comments.title")}</div>
				<div className="bg-amber-600 py-1.5 px-3 text-neutral-50 rounded">{mainComments.length}</div>
			</div>
			<div className="flex flex-col gap-2">
				{mainComments.map((comment, index) => {
					return (
						<div
							key={index}
							className="odd:border-b odd:border-neutral-500/30 even:border-b even:border-neutral-300 px-3 py-2 rounded "
						>
							<CommentItem
								comment={comment}
								parent={parent}
								setParent={setParent}
								subComments={subComments.filter((e) => e.parentCommentId === comment.commentId)}
								mutate={mutate}
							/>
						</div>
					);
				})}
			</div>
		</>
	);
};
