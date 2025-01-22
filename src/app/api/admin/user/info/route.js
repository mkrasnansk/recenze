import { userInfoUpdateAdmin } from "@/actions/db/user/update/userInfoUpdateAdmin";
import { getSession } from "@/app/api/auth/auth";

export async function POST(request) {
	const session = await getSession();
	if (!session && session.userrole !== "admin") {
		return Response.json({ status: 401, statusText: "Unauthorized" });
	}

	const body = await request.json();

	try {
		const data = await userInfoUpdateAdmin(body);
		return Response.json(data);
	} catch (error) {
		return Response.json({ status: 500 });
	}
}
