"use server";

import { connectCall } from "../connection";

export const addHelpMessageDb = async (data) => {
	const db = await connectCall();

	try {
		const [result, fields] = await db.execute(
			`
    INSERT INTO help_user_messages (email,subject,message)
    VALUES
    (?,?,?);
        `,
			[data.email, data.subject, data.message]
		);
		await db.end();
		return { message: "save", status: 200 };
	} catch (error) {
		await db.end();
		return { message: "error", status: 501 };
	}
};
