"use server";
import { getSession } from "@/app/api/auth/auth";
import { connectCall } from "../../connection";

export const productUpdate = async (params) => {
	const session = await getSession();
	if (!session) {
		return { message: "err.unautorized", status: 505 };
	}


	const db = await connectCall();

	try {
		const [result, fields] = await db.execute(
			`
       	UPDATE products
    		SET 
      			categoryId = ?,
      			subtitle = ?,
      			brandId = ?,
      			countryId = ?,
      			cityId = ?,
      			sellerId = ?,
      			address = ?,
				visible = ?,
				allovComments = ?
    		WHERE id = ?;
        `,
			[
				!!params.category ? params.category : 0,
				params.subtitle,
				!!params.brand ? params.brand : null,
				!!params.country ? params.country : null,
				!!params.city ? params.city : null,
				!!params.seller ? params.seller : null,
				params.address,
				params.visiblity,
				params.comments,
				params.id,
			]
		);
		await db.end();
		return { message: "save", status: 200 };
	} catch (error) {
		await db.end();
		if (error.code === "ER_DUP_ENTRY") {
			return { message: "error", status: 502 };
		}
		return { message: "error", status: 502 };
	}
};
