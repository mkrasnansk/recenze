"use server";

export const addSellers = async (db, seller) => {
	try {
		const [result, fields] = await db.execute(`CALL InsertOrSelectSeller(?, @seller_id);`, [seller]);
		const [data] = await db.execute("SELECT @seller_id");

		return data[0]["@seller_id"];
	} catch (error) {
		await db.end();
		return { message: "error", status: 501 };
	}
};
