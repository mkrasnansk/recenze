"use server";
import { validationEditReview } from "@/app/components/home/assets/validations";
import { productUpdate } from "../db/user/update/productUpdate";

const reCallback = async (f, s) => {
	const data = Object.fromEntries(f);

	const mutateData = {
		id: data.id,
		subtitle: data.subtitle,
		category: data.category,
		seller: data.seller,
		brand: data.brand,
		country: data.country,
		city: data.city,
		address: data.address,
		submit: data.submit,
		...(!!data.comments ? { comments: 1 } : { comments: 0 }),
		...(!!data.visiblity ? { visiblity: 1 } : { visiblity: 0 }),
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
			const res = await productUpdate(mutateData);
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

export const editProductActions = async (prevState, formData) => {
	return reCallback(formData, validationEditReview);
};
