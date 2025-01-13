"use server";

import { connectCall } from "../connection";

export const addNewsletterReg = async ({ email }) => {

	const db = await connectCall();
	try {
		const [result, fields] = await db.execute(
			`
            INSERT INTO newsletter_registered (email)
            VALUES (?);
            `,
			[email]
		);

		await db.end();
		return { message: "save", status: 200 };
	} catch (error) {
		await db.end();

		if (error.sqlMessage.includes("Duplicate")) {
			return { message: "duplicateEmail", status: 409 };
		}

		return { message: "error", status: 501 };
	}
};
