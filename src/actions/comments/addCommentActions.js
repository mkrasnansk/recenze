"use server";

import { commentProductAdd } from "../db/comments/commentProductAdd";

export const addCommentActions = async (e) => {
	// productId, message, reactionToUserId, parentCommentId
	console.log(e, "DATA ACTIONS");
	const res = await commentProductAdd(e);
	return res;
};
