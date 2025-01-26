"use client";
import React, { useEffect, useState } from "react";
import { CommentItem } from "./CommentItem";
import Loading from "@/app/[locale]/loading";
import { useI18n } from "@/locales/client";

const Sceleton = () => {
	return (
		<div className="flex gap-2 items-center">
			<div className="h-20">
				<div className=" bg-secondary-500 p-2 rounded-full w-fit">
					<div className="uppercase text-secondary-50 size-7 "></div>
				</div>
			</div>
			<div className="flex flex-col gap-1 ">
				<div className="flex gap-1 items-center">
					<div className="bg-secondary-400 w-[100px] h-5"></div>
					<div className="text-xs/3 bg-secondary-400 w-[50px] h-4"></div>
				</div>
				<div className="text-balance bg-secondary-600 w-[500px] h-4"></div>
				<div className="text-balance bg-secondary-600 w-[300px] h-4"></div>
			</div>
		</div>
	);
};

export const CommentsList = ({ data, loading, parent, setParent, mutate, allowed }) => {
	const t = useI18n();

	const [mainComments, setMainComments] = useState([]);
	const [subComments, setSubComments] = useState([]);
	const [reactions, setReactions] = useState([]);

	useEffect(() => {
		if (!!data?.comments) {
			const main = data.comments.filter((e) => !e.parentCommentId);
			const sub = data.comments.filter((e) => e.parentCommentId);
			setMainComments(main);
			setSubComments(sub);
			setReactions(data?.reactions);
		}
	}, [data]);

	if (loading) {
		return (
			<>
				<div className="flex flex-col gap-2 ">
					{[1, 2, 3].map((comment, index) => {
						return (
							<div
								key={index}
								className="animate-pulse odd:border-b odd:border-primary-500/30 even:border-b even:border-secondary-100 px-3 py-2 rounded "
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
			<div className="flex flex-col gap-2">
				{mainComments.map((comment, index) => {
					return (
						<div
							key={index}
							className="odd:border-b odd:border-secondary-500/30 even:border-b even:border-secondary-300 px-3 py-2 rounded "
						>
							<CommentItem
								allowed={allowed}
								comment={comment}
								parent={parent}
								reactions={reactions.filter((e) => e.commentId === comment.commentId)}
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
