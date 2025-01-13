"use server";

export const addCountry = async (db, country) => {
	try {
		const [result, fields] = await db.execute(
			`
    INSERT INTO countries (title)
    VALUES
    ('${country}');
        `,
			[]
		);
		return result.insertId;
	} catch (error) {
		await db.end();
		return { message: "error", status: 501 };
	}
};
