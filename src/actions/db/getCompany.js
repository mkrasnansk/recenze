"use server";
import { connectCall } from "./connection";

export const getCompany = async (id) => {
	const db = await connectCall();
	try {
		const [result, fields] = await db.execute(`select name from companies  WHERE id = ${id}`, []);

		await db.end();

		return result[0];
	} catch (error) {
		await db.end();
		return { message: "Error", status: 500 };
	}
};
