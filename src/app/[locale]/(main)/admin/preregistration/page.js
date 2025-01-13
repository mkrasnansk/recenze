import { getPreregistration } from "@/actions/db/admin/getPreregistration";
import Loading from "@/app/[locale]/loading";
import { PreRegistrationAdmin } from "@/app/components/admin/preregistration/PreRegistrationAdmin";

const page = async () => {
	const data = await getPreregistration();

	if (!data) return <Loading />;

	return <PreRegistrationAdmin data={data} />
};
export default page;
