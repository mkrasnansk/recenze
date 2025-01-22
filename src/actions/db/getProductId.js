"use server";

import { getSession } from "@/app/api/auth/auth";
import { connectCall } from "./connection";

export const getProductId = async (id) => {
	const session = await getSession();
	if (!session) {
		return { message: "err.unautorized", status: 505 };
	}

	const db = await connectCall();
	try {
		const [result, fields] = await db.execute(`select * from products where id = ?`, [id]);

		await db.end();
		const data = result[0];

		if (data.userCreatedId !== session.id && session.userrole !== "admin") {
			return { message: "err.unautorized", status: 506 };
		}
		return data;
	} catch (error) {
		await db.end();
		return error;
	}
};
