"use server";

import { base64decode } from "@/lib/base64";
import { connectCall } from "./connection";

const parseBinaryImage = (e) => {
	let image = !!e ? e.toString("base64") : null;
	if (!!image) {
		image = atob(image);
		image = base64decode(image);
		if (image.includes("data:image")) {
			return image;
		} else {
			return null;
		}
	} else {
		return null;
	}
};

export const getProductDetail = async (id) => {
	const db = await connectCall();
	try {
		const [result, fields] = await db.execute(`CALL GetProductById(?)`, [id]);

		const data = result[0];

		if (!data.length) {
			await db.end();
			return false;
		}

		const objdata = data[0];

		const coverParsed = parseBinaryImage(objdata.cover);
		const imagesParsed = [
			objdata.image0,
			objdata.image1,
			objdata.image2,
			objdata.image3,
			objdata.image4,
			objdata.image5,
		].map((e) => {
			return parseBinaryImage(e);
		});

		const parseData = {
			id: objdata.id,
			title: objdata.title,
			subtitle: objdata.subtitle,
			address: objdata.address,
			rating: objdata.rating,
			alias: objdata.alias,
			firstname: objdata.firstname,
			userrole: objdata.userrole,
			brand: objdata.brand,
			city: objdata.city,
			seller: objdata.seller,
			country: objdata.country,
			allovComments: objdata.allovComments,
			images: {
				cover: coverParsed,
				list: imagesParsed,
			},
		};

		await db.end();
		return parseData;
	} catch (error) {
		await db.end();

		return error;
	}
};
