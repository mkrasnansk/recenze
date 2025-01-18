"use server";

import { getSession } from "@/app/api/auth/auth";
import { connectCall } from "../connection";

export const getProducts = async () => {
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
