"use server";

import { getSession } from "@/app/api/auth/auth";
import { connectCall } from "../connection";

export const getUserInfo = async () => {
	const session = await getSession();
	if (!session) {
		return { message: "Unautorized", status: 505 };
	}
	const db = await connectCall();

	try {
		const [result, fields] = await db.execute(
			`
       SELECT * FROM users WHERE id = ?;
        `,
			[session.id]
		);

		await db.end();
		return result[0];
	} catch (error) {
		await db.end();
		return { message: "Internal server error", status: 500 };
	}
};
