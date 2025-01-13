"use server";

import { getSession } from "@/app/api/auth/auth";
import { connectCall } from "../../connection";

export const addVotePros = async (voteId) => {
	const session = await getSession();
	if (!session) {
		return { message: "Unauthorized", status: 401 };
	}
	const db = await connectCall();

	try {
		const [result, fields] = await db.execute(
			`
            INSERT INTO votesPros (voteId, userId)
            VALUES (?,?);
            `,
			[voteId, session.id]
		);
		await db.end();
		return { message: "success", status: 200 };
	} catch (error) {
		await db.end();
		return { message: error, status: 501 };
	}
};
