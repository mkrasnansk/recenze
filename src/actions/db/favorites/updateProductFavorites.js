"use server";
import { getSession } from "@/app/api/auth/auth";
import { connectCall } from "../connection";

export const updateProductFavorites = async (props) => {
	const { id, increase } = props;
	const session = await getSession();

	if (!session) {
		return { message: "Unauthorized", status: 401 };
	}
	const db = await connectCall();

	if (increase) {
		try {
			const [result, fields] = await db.execute(
				`
				INSERT INTO favorites (productId, userId) VALUES (?,?);
			`,
				[id, session.id]
			);
			await db.end();
			return { message: "ok", status: 200 };
		} catch (error) {
			await db.end();
			return { message: "error", status: 502 };
		}
	} else {
		try {
			const [result, fields] = await db.execute(
				`
				DELETE FROM favorites WHERE productId = ? and userId = ?;
			`,
				[id, session.id]
			);
			await db.end();
			return { message: "ok", status: 200 };
		} catch (error) {
			await db.end();
			return { message: "error", status: 502 };
		}
	}
};
