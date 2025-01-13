"use server";

import { connectCall } from "../connection";

export const getHelpMessagesDb = async (data) => {
	const db = await connectCall();

	try {
		const [result, fields] = await db.execute(
			`
    select * from help_user_messages 
        `,
			[]
		);
		await db.end();
		return result;
	} catch (error) {
		await db.end();
		return { message: "error", status: 501 };
	}
};
