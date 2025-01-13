"use server";

import { connectCall } from "../connection";

export const addUser = async (user) => {
	const nameArr = user.name.split(" ");
	const first = nameArr[0];
	const last = nameArr[1];
	const email = user.email;
	const img = user.image;

	const db = await connectCall();
	try {
		const [result, fields] = await db.execute(
			`
            INSERT INTO users (firstname,lastname,alias,email,password,userrole,imageurl)
            VALUES (?,?,?,?,?,?,?);
            `,
			[first, last, first, email, first, "user", img]
		);

		await db.end();
		return { id: result.insertId, alias: result.alias, userrole: "user" };
	} catch (error) {
		await db.end();
		return { message: "error", status: 501 };
	}
};
