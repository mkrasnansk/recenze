"use server";

export const addCity = async (db, city) => {
	try {
		const [result, fields] = await db.execute(
			`
    INSERT INTO cities (title)
    VALUES
    ('${city}');
        `,
			[]
		);
		return result.insertId;
	} catch (error) {
		await db.end();
		return { message: "error", status: 501 };
	}
};
