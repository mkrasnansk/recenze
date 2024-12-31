import { getUserReviewsById } from "@/actions/db/user/getReviews";
import { getSession } from "../../auth/auth";

export async function GET() {
	const session = await getSession();
	if (!session) {
		return Response.json({ status: 401, statusText: "Unauthorized" });
	}

	try {
		const data = await getUserReviewsById(session.id);
		console.log(data, "DATA");
		return Response.json(data);
	} catch (error) {
		console.error(error);
		return Response.json({ status: 500 });
	}
}
