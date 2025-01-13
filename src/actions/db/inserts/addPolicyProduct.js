"use server";

export const addPolicyProduct = async (db, data) => {
	try {
		const [result, fields] = await db.execute(
			`
    INSERT INTO policy (userId, productId)
    VALUES
    (${data.user}, ${data.product});
        `,
			[]
		);
		return result.insertId;
	} catch (error) {
		await db.end();
		return { message: "error", status: 501 }; // MOZES SETOVAT INZERTY OBRAZKOV A PRODUKTU
	}
};
