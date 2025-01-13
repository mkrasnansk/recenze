"use server";

import { getSession } from "@/app/api/auth/auth";
import { connectCall } from "../connection";

export const getFavoritesCountByProductId = async (productId) => {
	const session = await getSession();
	const db = await connectCall();
	let favoriteData = { total: null, isFavorite: null, status: 200 };
	try {
		const [result, fields] = await db.execute(
			`
				SELECT COUNT(*) AS total_rows 
				FROM favorites s
				WHERE productId = ?;
			`,
			[productId]
		);

		favoriteData.total = result[0].total_rows;
	} catch (error) {
		await db.end();
		return { message: "error", status: 502 };
	}
	if (!!session) {
		try {
			const [result, fields] = await db.execute(
				`
				SELECT id
				FROM favorites 
				WHERE productId = ? and userId = ?;
			`,
				[productId, session.id]
			);

			favoriteData.isFavorite = !!result.length;
		} catch (error) {
			await db.end();
			return { message: "error", status: 503 };
		}
	}
	await db.end();
	return favoriteData;
};
