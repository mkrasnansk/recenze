import { connectCall } from "../connection";

export const unsuscribeNewsletter = async ({ email }) => {
	const db = await connectCall();
	try {
		const [result, fields] = await db.execute(
			`
            DELETE from newsletter_registered where email = ?;
            `,
			[email]
		);
		await db.end();
		return { message: "delete", status: 200 };
	} catch (error) {
		await db.end();

		console.log(error);

		return { message: "error", status: 501 };
	}
};
