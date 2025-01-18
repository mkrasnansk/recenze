"use server";

import { getSession } from "@/app/api/auth/auth";
import { connectCall } from "../connection";

export const deleteUserById = async (id) => {
	const session = await getSession();
	if (!session) {
		return { message: "err.unautorized", status: 505 };
	}
	if (session.userrole !== "admin") {
		return { message: "err.unautorized", status: 505 };
	}

	const db = await connectCall();
	try {
		const [result, fields] = await db.execute(
			`
        delete from users where id = ?
        `,
			[id]
		);

		await db.end();

		return { message: " Deleted", status: 200 };
	} catch (error) {
		await db.end();
		return { message: error, status: 500 };
	}
};
