"use server";
import { validationAddReview } from "@/app/components/home/assets/validations";
import { addProduct } from "../db/addProduct";
import { b64toBlob } from "@/app/components/assets/fn";

const toBlob = async (a) => {
	const stream = await fetch(a).then((res) => res.blob());

	const blob = URL.createObjectURL(stream);
	console.log(blob);
	return blob;
};

const reCallback = async (f, s) => {
	const data = Object.fromEntries(f);

	// const buf = b64toBlob(data.base64);

	let blobs = {
		...(!!data.base64cover && { cover: await toBlob(data.base64cover) }),
		...(!!data.base640 && { image0: await toBlob(data.base640) }),
		...(!!data.base641 && { image1: await toBlob(data.base641) }),
		...(!!data.base642 && { image2: await toBlob(data.base642) }),
		...(!!data.base643 && { image3: await toBlob(data.base643) }),
		...(!!data.base644 && { image4: await toBlob(data.base644) }),
	};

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

	console.log({ ...mutateData });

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
