"use server";

import { getSession } from "@/app/api/auth/auth";
import { connectCall } from "../connection";

export const productCommentsGet = async (productId) => {
	const session = await getSession();
	const db = await connectCall();

	try {
		const [result, fields] = await db.execute(`CALL GetCommentsWithReactions(?,?);`, [
			productId,
			!!session?.id ? session.id : null,
		]);
		await db.end();

		return { comments: result[0], reactions: result[1] };
	} catch (error) {
		await db.end();

		return error;
	}
};
