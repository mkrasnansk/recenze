"use server";
import { connectCall } from "./connection";

export const postReview = async (title, subtitle, categoryId, img, prodId) => {
	const db = await connectCall();
	try {
		const [result, fields] = await db.execute(
			`
      INSERT INTO products (userCreatedId, title,subtitle,categoryId,imagesrc,product_id)
      VALUES  (1,${title},${subtitle},${categoryId},${img},${prodId})
        `,
			[]
		);

		await db.end();

		return result;
	} catch (error) {
		await db.end();
		return { message: "error", status: 501 };
	}
};
