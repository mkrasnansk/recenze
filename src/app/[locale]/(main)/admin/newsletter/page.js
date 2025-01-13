import { getNewsletter } from "@/actions/db/admin/getNewsletter";
import Loading from "@/app/[locale]/loading";
import { NewsletterAdmin } from "@/app/components/admin/newsletter/NewsletterAdmin";

const page = async () => {
	const data = await getNewsletter();

	if (!data) return <Loading />;

	return <NewsletterAdmin data={data} />
};
export default page;
