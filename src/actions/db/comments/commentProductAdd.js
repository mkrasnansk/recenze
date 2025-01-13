"use server";

import { getSession } from "@/app/api/auth/auth";
import { connectCall } from "../connection";

export const commentProductAdd = async ({ productId, message, reactionToUserId, parentCommentId }) => {
	const session = await getSession();
	if (!session) {
		return { message: "Unauthorized", status: 401 };
	}
	const db = await connectCall();
	try {
		const [result, fields] = await db.execute(
			`   INSERT INTO comments (productId, userId, message, reactionToUserId, parentCommentId)
                VALUES (?, ?, ?, ?, ?);`,
			[productId, session.id, message, reactionToUserId, parentCommentId]
		);
		await db.end();
		return { status: 200, message: "success" };
	} catch (error) {
		await db.end();
		return { status: 500, message: error };
	}
};
