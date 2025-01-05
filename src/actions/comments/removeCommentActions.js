"use server";

import { commentProductDelete } from "../db/comments/commentProductDelete";

export const removeCommentActions = async (e) => {
	// productId, message, reactionToUserId, parentCommentId
	console.log(e, "DATA ACTIONS");
	const res = await commentProductDelete(e);
	return res;
};
