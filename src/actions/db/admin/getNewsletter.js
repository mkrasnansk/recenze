"use server";

import { connectCall } from "../connection";

export const getNewsletter = async () => {
	const db = await connectCall();
	try {
		const [result, fields] = await db.execute(
			`
        select * from newsletter_registered
        `,
			[]
		);

		await db.end();
		return result;
	} catch (error) {
		await db.end();

		return error;
	}
};
// withoutVal
