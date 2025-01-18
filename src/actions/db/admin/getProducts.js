"use server";

import { connectCall } from "../connection";

export const getProducts = async () => {
	const db = await connectCall();
	try {
		const [result, fields] = await db.execute(
			`
        select * from products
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
