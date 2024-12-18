"use server";
import { validationAddReview } from "@/app/components/home/assets/validations";
import { addProduct } from "../db/inserts/addProduct";
import { base64decode, base64encode, base64ToBytes } from "@/lib/base64";

const reCallback = async (f, s) => {
	const data = Object.fromEntries(f);

	let blobs = {
		...(!!data.base64cover && { cover: base64encode(data.base64cover) }),
		...(!!data.base640 && { image0: base64encode(data.base640) }),
		...(!!data.base641 && { image1: base64encode(data.base641) }),
		...(!!data.base642 && { image2: base64encode(data.base642) }),
		...(!!data.base643 && { image3: base64encode(data.base643) }),
		...(!!data.base644 && { image4: base64encode(data.base644) }),
	};
	const aarblob = Array.from(blobs).map((e) => {
		return { ...e };
	});
	console.log(aarblob, "-----------------------------------aarblob-----------------------");

	const mutateData = {
		productTitle: data.productTitle,
		subtitle: data.subtitle,
		unloadImage: data.unloadImage,
		seller: data.seller,
		brand: data.brand,
		country: data.country,
		city: data.city,
		address: data.address,
		submit: data.submit,
		...(!!data.policy && { policy: true }),
		blobs,
	};

	const p = s.safeParse({ ...mutateData });

	if (p.success) {
		// const bodyData = {
		// 	title: data.productTitle,
		// 	subtitle: data.subtitle,
		// 	imagesrc: data.base64,
		// 	companie: data.companie,
		// 	url: data.urlLink,
		// 	categoy: data.category,
		// };

		try {
			const res = await addProduct(mutateData);
			return res;
		} catch (error) {
			console.log(error, "ERR THEN CATCH");
		}
	} else {
		console.log(p.error.issues, "INVALID");
		return {
			message: "err.invalid",
			issues: p.error.issues,
		};
	}
};

export const addingActions = async (prevState, formData) => {
	return reCallback(formData, validationAddReview);
};
