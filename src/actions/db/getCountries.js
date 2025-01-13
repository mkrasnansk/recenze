"use server";
import { connectCall } from "./connection";

export const getCountries = async () => {
	const db = await connectCall();
	try {
		const [result, fields] = await db.execute(
			`
        select * from countries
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
// withoutVal
