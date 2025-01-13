"use server";

import { connectCall } from "../connection";

export const getUserReviewsById = async (id) => {
	try {
		const db = await connectCall();
		const [result, fields] = await db.execute(
			`
        select * from products where userCreatedId = ?
        `,
			[id]
		);

		await db.end();

		return result;
	} catch (error) {

		return error;
	}
};
