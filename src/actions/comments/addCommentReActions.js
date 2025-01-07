"use server";

import { commentProductReactionToggler } from "../db/comments/commentProductReactionToggler";

export const addCommentReActions = async (e) => {
	const res = await commentProductReactionToggler(e);
	return res;
};
