import { getUsers } from "@/actions/db/admin/getUsers";
import Loading from "@/app/[locale]/loading";
import { UsersAdmin } from "@/app/components/admin/users/UsersAdmin";

const page = async () => {
	const data = await getUsers();

	if (!data) return <Loading />;

	return <UsersAdmin data={data} />
};
export default page;
