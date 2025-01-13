"use server";
import { getSession } from "@/app/api/auth/auth";
import { connectCall } from "../connection";
import { addBrand } from "./addBrand";
import { addCity } from "./addCity";
import { addCountry } from "./addCountry";
import { addImages } from "./addImages";
import { addPolicyProduct } from "./addPolicyProduct";
import { addSellers } from "./addSellers";

export const addProduct = async (params) => {
	const session = await getSession();
	if (!session) {
		return { message: "err.unautorized", status: 505 };
	}

	// console.log(params.blobs);
	// return { message: "error", status: 502 };

	const db = await connectCall();
	//-------------------------------------------------------------//CONNECT
	let sellerId = null;
	let cityId = null;
	let brandId = null;
	let countryId = null;
	let newProductId;
	let accept = false;
	//-------------------------------------------------------------//VARIABLES ID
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
	//-------------------------------------------------------------//COUNTRY
	try {
		const brand = !!params.brand && !!parseInt(params.brand) ? parseInt(params.brand) : brandId;
		const country = !!params.country && !!parseInt(params.country) ? parseInt(params.country) : countryId;
		const city = !!params.city && !!parseInt(params.city) ? parseInt(params.city) : cityId;
		const seller = !!params.seller && !!parseInt(params.seller) ? parseInt(params.seller) : sellerId;

		const [result, fields] = await db.execute(
			`
      	INSERT INTO products 
      				(userCreatedId,categoryId,title,subtitle,brandId,countryId,cityId,sellerId, address) 
      				VALUES (?,?,?,?,?,?,?,?,?);
        `,
			[session.id, 0, params.productTitle, params.subtitle, brand, country, city, seller, params.address]
		);
		newProductId = result.insertId;
	} catch (error) {
		if (error.code === "ER_DUP_ENTRY") {
			return { message: "error", status: 502 };
		}
		return { message: "error", status: 502 };
	}
	//-------------------------------------------------------------//PRODUCT
	if (Object.entries(params.blobs).length > 0) {
		addImages(db, { user: 1, product: newProductId, images: params.blobs });
	}
	//-------------------------------------------------------------//IMAGES
	if (params.policy) {
		const policy = await addPolicyProduct(db, { user: 1, product: newProductId });
		if (!!policy) {
			accept = true;
		}
	}
	//-------------------------------------------------------------//POLICY

	if (accept) {
		await db.end();
		return { message: "save", status: 200 };
	} else {
		await db.end();
		return { message: "err.invalid", status: 502 };
	}
};
