import { getHelpMessagesDb } from "@/actions/db/helpCenter/getMessages";
import Loading from "@/app/[locale]/loading";
import { HelpMessageAdmin } from "@/app/components/admin/help/HelpMessageAdmin";

const page = async () => {
	const data = await getHelpMessagesDb();

	if (!data) return <Loading />;

	return <HelpMessageAdmin data={data} />;
};
export default page;
