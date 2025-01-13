"use server";

import { connectCall } from "../connection";

export const getPreregistration = async () => {
	const db = await connectCall();
	try {
		const [result, fields] = await db.execute(
			`
        select * from pre_register_competition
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
