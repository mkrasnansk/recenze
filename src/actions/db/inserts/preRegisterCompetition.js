"use server";

import { connectCall } from "../connection";

export const preRegisterCompetition = async ({ email }) => {

	const db = await connectCall();
	try {
		const [result, fields] = await db.execute(
			`
            INSERT INTO pre_register_competition (email)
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
