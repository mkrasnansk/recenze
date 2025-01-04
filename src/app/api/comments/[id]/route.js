import { productCommentsGet } from "@/actions/db/comments/commentsProductGet";

export async function GET(request, { params }) {
	console.log(params);

	try {
		const data = await productCommentsGet(params.id);
		return Response.json(data);
	} catch (error) {
		console.error(error);
		return Response.json({ status: 500 });
	}
}
