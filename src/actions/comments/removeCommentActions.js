"use server";

import { commentProductDelete } from "../db/comments/commentProductDelete";

export const removeCommentActions = async (e) => {
	// productId, message, reactionToUserId, parentCommentId
	const res = await commentProductDelete(e);
	return res;
};
