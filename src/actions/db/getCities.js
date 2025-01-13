"use server";
import { connectCall } from "./connection";

export const getCities = async (text = "a") => {
	const db = await connectCall();
	try {
		const [result, fields] = await db.execute(
			`
		select id, title from cities where title like '%${text}%' LIMIT 10
		`,
			[]
		);
		await db.end();

		return result;
	} catch (error) {
		await db.end();

		return { message: "Error", status: 500 };
	}
};
export const getCitiesById = async (id) => {
	try {
		const db = await connectCall();
		const [result, fields] = await db.execute(
			`
		select id, title from cities where id = ?
		`,
			[id]
		);

		await db.end();

		return result;
	} catch (error) {
		return { message: "Error", status: 500 };
	}
};
