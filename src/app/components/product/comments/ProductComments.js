"use client";
import { addCommentActions } from "@/actions/comments/addCommentActions";
import { fetcher } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import { handleOpenNotification, handleTemplateNotification } from "@/store/features/notification/notificationSlice";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { useDispatch } from "react-redux";
import useSWR from "swr";
import { ButtonIcon } from "../../ButtonIcon";
import { AddCommentAutorized, AddCommentUnautorized } from "../../notifications/AddCommentUnautorized";
import { CommentsList } from "./components/CommentsList";
import { Subheading } from "../../Text";

export const ProductComments = ({ id, allowed }) => {
	const t = useI18n();
	const dispatch = useDispatch();
	const [message, setMessage] = useState("");
	const [parent, setParent] = useState(null);
	const { data, error, isLoading, mutate, isValidating } = useSWR(`/api/comments/${id}`, fetcher, {
		revalidateIfStale: false,
		revalidateOnFocus: false,
		revalidateOnReconnect: false,
	});

	const handleAddComment = () => {
		// productId, message, reactionToUserId, parentCommentId
		if (message.trim() === "") {
			return;
		}
		addCommentActions({
			productId: id,
			message,
			reactionToUserId: null,
			parentCommentId: !!parent?.commentId ? parent.commentId : null,
		}).then((e) => {
			if (e.message === "Unauthorized") {
				dispatch(handleTemplateNotification(() => <AddCommentUnautorized />));
				dispatch(handleOpenNotification(true));
			}
			if (e.status === 200) {
				dispatch(handleTemplateNotification(() => <AddCommentAutorized />));
				dispatch(handleOpenNotification(true));
				mutate();
				setMessage("");
			}
		});
	};

	return (
		<div className="bg-secondary-200 p-4 rounded-md ">
			<div className="py-4 px-2 flex flex-col">
				<div className="mb-4">
					<Subheading className="flex gap-2 items-center">
						{t("comments.title")}

						<div className="bg-secondary-600 py-0.5 px-2 rounded  text-xs font-thin text-secondary-50">
							{!!data?.comments?.length ? data.comments.filter((e) => !e.parentCommentId).length : 0}
						</div>
					</Subheading>
				</div>
				{allowed && (
					<div className="relative flex flex-col gap-1">
						<textarea
							className="block w-full rounded py-1.5  shadow-sm  text-sm border border-secondary-500 bg-secondary-100/50 "
							type="text"
							name="message"
							id="message"
							rows="2"
							placeholder={t("comments.placeholder")}
							onChange={(e) => setMessage(e.target.value)}
							value={message}
						/>
						<div className="flex justify-end items-center gap-4">
							{parent && (
								<div className="flex gap-2 items-center">
									<XMarkIcon
										className="size-4 cursor-pointer text-secondary-600 hover:text-primary-800"
										onClick={() => setParent(null)}
									/>
									<div className="size-4 rounded-full bg-primary-600"></div>
									<div>
										{t("comments.reactionTo")} <span className="text-primary-800">{parent.alias}</span>
									</div>
								</div>
							)}
							<ButtonIcon
								type="button"
								press={handleAddComment}
								icon="PaperAirplaneIcon"
								name={t("comments.sendButton")}
								rightSide
								iconType="solid"
								iconClass="size-4 "
								className=" px-4 py-2 rounded-sm text-xs bg-secondary-600 text-secondary-50 uppercase"
							></ButtonIcon>
						</div>
					</div>
				)}
				<CommentsList
					allowed={allowed}
					data={data}
					loading={isLoading || isValidating}
					parent={parent}
					setParent={setParent}
					mutate={() => mutate()}
				/>
			</div>
		</div>
	);
};
