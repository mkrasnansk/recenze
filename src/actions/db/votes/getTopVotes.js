"use server";

import { connectCall } from "../connection";

export const getTopVotes = async (productId) => {
	const db = await connectCall();

	try {
		const [result, fields] = await db.execute(
			`
           CALL GetTopVotes(?);
            `,
			[productId]
		);
		await db.end();
        
		return { pros: result[0].filter((e) => !!e.vote_type), dis: result[1].filter((e) => !e.vote_type) };
	} catch (error) {
		await db.end();
		return { message: error, status: 501 };
	}
};
