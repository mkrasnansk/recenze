import { getProductVotes } from "@/actions/db/votes/getProductVotes";

export async function GET(request, { params }) {
	try {
		const data = await getProductVotes(params.id);
		return Response.json(data);
	} catch (error) {
		console.error(error);
		return Response.json({ status: 500 });
	}
}
