import { getPreregistration } from "@/actions/db/admin/getPreregistration";
import { getHelpMessagesDb } from "@/actions/db/helpCenter/getMessages";
import Loading from "@/app/[locale]/loading";
import { PreRegistrationAdmin } from "@/app/components/admin/preregistration/PreRegistrationAdmin";
import { Suspense } from "react";

const page = async () => {
	const data = await getPreregistration();

	if (!data) return <Loading />;

	return <Suspense fallback={<Loading />}>{<PreRegistrationAdmin data={data} />}</Suspense>;
};
export default page;
