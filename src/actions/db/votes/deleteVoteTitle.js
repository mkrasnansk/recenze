"use server";

import { getSession } from "@/app/api/auth/auth";
import { connectCall } from "../connection";

export const deleteVoteTitle = async (props) => {
	const { voteId, vote_type } = props;
	const session = await getSession();

	if (!session || session.user.email !== "miso.krasnansky@gmail.com") {
		return { message: "Unauthorized", status: 401 };
	}
	const db = await connectCall();

	try {
		const [result, fields] = await db.execute(
			`
            DELETE FROM votes WHERE id = ? AND vote_type = ?;
            `,
			[voteId, vote_type]
		);
		await db.end();
		return { message: "success", status: 200 };
	} catch (error) {
		await db.end();
		return { message: error, status: 501 };
	}
};
