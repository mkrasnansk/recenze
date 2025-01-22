"use server";
import { getSession } from "@/app/api/auth/auth";
import { connectCall } from "../../connection";

export const userInfoUpdateAdmin = async (params) => {
	const session = await getSession();
	if (!session) {
		return { message: "err.unautorized", status: 505 };
	}
	const db = await connectCall();

	try {
		const [result, fields] = await db.execute(
			`
       	UPDATE users
    		SET 
      			firstname = ?,
      			lastname = ?,
      			alias = ?,
				email = ?,
      			bio = ?,
				userrole = ?,
				updated_at = CURRENT_TIMESTAMP
    		WHERE id = ?;
        `,
			[params.firstName, params.lastName, params.email, params.alias, params.bio, params.role, params.id]
		);

		await db.end();
		return { message: "save", status: 200 };
	} catch (error) {
		await db.end();
		return { message: "error", status: 502 };
	}
};
