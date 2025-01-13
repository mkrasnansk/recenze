"use server";
import { connectCall } from "./connection";

export const getLastFourReviews = async (idCategory = null) => {
	const db = await connectCall();
	try {
		const [result, fields] = await db.execute(
			`
        select 
u.firstname as firstname, 
u.lastname, 
u.userrole,
u.imageurl,
p.id as productId, 
p.title,
u.alias,
p.subtitle,
p.categoryId,
p.sellerId,
p.brandId,
p.cityId,
p.countryId,
p.rating,
p.address,
p.created_at  
from products p 
INNER JOIN users u on p.userCreatedId = u.id
WHERE COALESCE(${idCategory}, p.categoryId) = p.categoryId and p.visible = 1
ORDER BY p.created_at DESC LIMIT 4
        `,
			[]
		);

		await db.end();

		return result;
	} catch (error) {
		await db.end();
		return { message: "Error", status: 500 };
	}
};

export const searchReviews = async (searchString, idCategory = null) => {
	const db = await connectCall();
	try {
		const [result, fields] = await db.execute(
			`
      SELECT 
u.firstname as firstname, 
u.lastname, 
u.userrole,
u.imageurl,
p.id as productId, 
p.title,
p.subtitle,
p.categoryId,
p.sellerId,
p.brandId,
p.cityId,
p.countryId,
p.rating,
p.address,
p.created_at  
from products p 
INNER JOIN users u on p.userCreatedId = u.id
WHERE p.title like '%${searchString}%' AND COALESCE(${idCategory}, p.categoryId) = p.categoryId and p.visible = 1
ORDER BY p.created_at DESC
        `,
			[]
		);

		await db.end();

		return result;
	} catch (error) {
		await db.end();

		return { message: "Error", status: 500 };
	}
};
