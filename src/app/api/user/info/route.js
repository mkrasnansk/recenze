import { getUserInfo } from "@/actions/db/user/getFavorites";
import { userInfoUpdate } from "@/actions/db/user/update/userInfoUpdate";
import { getSession } from "../../auth/auth";

export async function GET() {
	const session = await getSession();
	if (!session) {
		return Response.json({ status: 401, statusText: "Unauthorized" });
	}

	try {
		const data = await getUserInfo();
		return Response.json(data);
	} catch (error) {
		console.error(error);
		return Response.json({ status: 500 });
	}
}
export async function POST(request) {
	const session = await getSession();
	if (!session) {
		return Response.json({ status: 401, statusText: "Unauthorized" });
	}

	const body = await request.json();

	try {
		const data = await userInfoUpdate(body);
		return Response.json(data);
	} catch (error) {
		console.error(error);
		return Response.json({ status: 500 });
	}
}
