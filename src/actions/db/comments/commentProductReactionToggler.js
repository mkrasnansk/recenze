"use server";

import { getSession } from "@/app/api/auth/auth";
import { connectCall } from "../connection";

export const commentProductReactionToggler = async ({ commentId, reactionType, productId }) => {
	const session = await getSession();
	if (!session) {
		return { message: "Unauthorized", status: 401 };
	}
	const db = await connectCall();
	try {
		const [result, fields] = await db.execute(`CALL ManageCommentReaction(?,?,?,?);`, [
			commentId,
			session.id,
			productId,
			reactionType,
		]);
		await db.end();
		return { status: 200, message: "success" };
	} catch (error) {
		await db.end();

		return { status: 500, message: error };
	}
};

//ManageCommentReaction
