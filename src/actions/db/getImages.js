"use server";
import { base64decode } from "@/lib/base64";
import { connectCall } from "./connection";

export const getImages = async (idProd) => {
	const db = await connectCall();
	try {
		const [result, fields] = await db.execute(
			`
        select * from images where idProduct = ?
        `,
			[idProd]
		);

		await db.end();
		return result;
	} catch (error) {
		await db.end();

		return { message: "Error", status: 500 };
	}
};

export const getLastCoverImages = async (idsProd) => {
	const db = await connectCall();
	try {
		const [result, fields] = await db.query(
			`CALL GetImagesByMultipleProductIds(?)
        `,
			[JSON.stringify(idsProd)]
		);

		await db.end();
		const filterResult = result[0];

		const returnResult = filterResult.map((e) => {
			let coverParsed = !!e?.cover ? e.cover.toString("base64") : null;
			if (!!coverParsed) {
				coverParsed = atob(coverParsed);
				coverParsed = base64decode(coverParsed);
			}
			return { ...e, cover: coverParsed };
		});

		return returnResult;
	} catch (error) {
		await db.end();

		return { message: "Error", status: 500 };
	}
};
