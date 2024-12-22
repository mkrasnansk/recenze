import { getHelpMessagesDb } from "@/actions/db/helpCenter/getMessages";
import Loading from "@/app/[locale]/loading";
import { HelpMessageAdmin } from "@/app/components/admin/help/HelpMessageAdmin";
import { Suspense } from "react";

const page = async () => {
	const data = await getHelpMessagesDb();

	if (!data) return <Loading />;

	return <Suspense fallback={<Loading />}>{<HelpMessageAdmin data={data} />}</Suspense>;
};
export default page;
