"use server";
import { getSession } from "@/app/api/auth/auth";
import { connectCall } from "../../connection";
import { addSellers } from "../../inserts/addSellers";
import { addCity } from "../../inserts/addCity";
import { addBrand } from "../../inserts/addBrand";
import { addCountry } from "../../inserts/addCountry";

export const productUpdate = async (params) => {
	const session = await getSession();
	if (!session) {
		return { message: "err.unautorized", status: 505 };
	}

	const db = await connectCall();

	let sellerId = null;
	let cityId = null;
	let brandId = null;
	let countryId = null;

	if (!!params.seller && !parseInt(params.seller)) {
		// JE A JE TO STRING TAK INSERTUJEM
		sellerId = await addSellers(db, params.seller);
	}
	//-------------------------------------------------------------//SELLER
	if (!!params.city && !parseInt(params.city)) {
		// JE A JE TO STRING TAK INSERTUJEM
		cityId = await addCity(db, params.city);
	}
	//-------------------------------------------------------------//SELLER
	if (!!params.brand && !parseInt(params.brand)) {
		// JE A JE TO STRING TAK INSERTUJEM
		brandId = await addBrand(db, params.brand);
	}
	//-------------------------------------------------------------//BRAND
	if (!!params.country && !parseInt(params.country)) {
		// JE A JE TO STRING TAK INSERTUJEM
		countryId = await addCountry(db, params.country);
	}

	try {
		const brand = !!params.brand && !!parseInt(params.brand) ? parseInt(params.brand) : brandId;
		const country = !!params.country && !!parseInt(params.country) ? parseInt(params.country) : countryId;
		const city = !!params.city && !!parseInt(params.city) ? parseInt(params.city) : cityId;
		const seller = !!params.seller && !!parseInt(params.seller) ? parseInt(params.seller) : sellerId;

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
				brand,
				country,
				city,
				seller,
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
