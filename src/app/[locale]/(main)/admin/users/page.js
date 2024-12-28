import { getUsers } from "@/actions/db/admin/getUsers";
import Loading from "@/app/[locale]/loading";
import { UsersAdmin } from "@/app/components/admin/users/UsersAdmin";
import { Suspense } from "react";

const page = async () => {
	const data = await getUsers();

	if (!data) return <Loading />;

	return <Suspense fallback={<Loading />}>{<UsersAdmin data={data} />}</Suspense>;
};
export default page;
