"use server";

import { getSession } from "@/app/api/auth/auth";
import { connectCall } from "../connection";

export const updateComment = async ({ message, commentId }) => {
	const session = await getSession();
	if (!session) {
		return { message: "Unauthorized", status: 401 };
	}
	const db = await connectCall();

	try {
		const [result, fields] = await db.execute(
			`   UPDATE comments
                SET message = ?, updated_at = CURRENT_TIMESTAMP
                WHERE id = ? AND userId = ?;`,
			[message, commentId, session.id]
		);
		await db.end();
		return result;
	} catch (error) {
		await db.end();
		return error;
	}
};
