"use server";

import { commentProductAdd } from "../db/comments/commentProductAdd";

export const addCommentActions = async (e) => {
	const res = await commentProductAdd(e);
	return res;
};
