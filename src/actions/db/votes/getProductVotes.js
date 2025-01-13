"use server";

import { getSession } from "@/app/api/auth/auth";
import { connectCall } from "../connection";

export const getProductVotes = async (productId) => {
	const session = await getSession();

	const db = await connectCall();

	try {
		const [result, fields] = await db.execute(
			`
            CALL GetVotesWithDetails(?,?);
            `,
			[productId, !!session?.id ? session.id : null]
		);
		await db.end();
		return { pros: result[0].filter((e) => !!e.vote_type), dis: result[0].filter((e) => !e.vote_type) };
	} catch (error) {
		await db.end();
		return { message: error, status: 501 };
	}
};
