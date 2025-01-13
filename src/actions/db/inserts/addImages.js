"use server";

export const addImages = async (db, data) => {
	const {
		cover = null,
		image0 = null,
		image1 = null,
		image2 = null,
		image3 = null,
		image4 = null,
		image5 = null,
	} = data.images;

	try {
		const [result, fields] = await db.execute(
			`
    INSERT INTO images (idUser, idProduct, cover, image0, image1, image2, image3, image4, image5)
    VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?);
        `,
			[data.user, data.product, cover, image0, image1, image2, image3, image4, image5]
		);
	} catch (error) {
		await db.end();
		return { message: "error", status: 501 }; // MOZES SETOVAT INZERTY OBRAZKOV A PRODUKTU
	}
};
