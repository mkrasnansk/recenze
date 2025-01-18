"use server";

import { getSession } from "@/app/api/auth/auth";
import { connectCall } from "../connection";


export const getHelpMessagesDb = async (data) => {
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
