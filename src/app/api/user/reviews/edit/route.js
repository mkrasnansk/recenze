import { getProductId } from "@/actions/db/getProductId";

export async function GET(request) {
	const { searchParams } = new URL(request.url);
	const id = searchParams.get("id");
	try {
		const data = await getProductId(id);
		console.log(data, "data from edit product");

		return Response.json(data);
	} catch (error) {
		console.error(error);
		return Response.json({ status: 500 });
	}
}
