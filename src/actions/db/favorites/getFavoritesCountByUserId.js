"use server";
import { getSession } from "@/app/api/auth/auth";
import { connectCall } from "../connection";

export const getFavoritesCountByUserId = async (productId) => {
	//TODO toto je pre list userovich obľúbených produktov
	const session = await getSession();
	if (!session) {
		return { message: "Unauthorized", status: 401 };
	}
	const db = await connectCall();

	try {
		const [result, fields] = await db.execute(
			`
				INSERT INTO favorites (productId, userId) VALUES (?,?);
			`,
			[productId, session.id]
		);
		await db.end();
		return { message: "ok", status: 200 };
	} catch (error) {
		await db.end();
		return { message: "error", status: 502 };
	}
};
