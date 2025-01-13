"use server";

export const addBrand = async (db, brand) => {
	try {
		const [result, fields] = await db.execute(`CALL InsertOrSelectBrands(?, @brand_id);`, [brand]);
		const [data] = await db.execute("SELECT @brand_id");

		return data[0]["@brand_id"];
	} catch (error) {
		await db.end();
		return { message: "error", status: 501 };
	}
};
