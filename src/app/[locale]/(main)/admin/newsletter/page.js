import { getNewsletter } from "@/actions/db/admin/getNewsletter";
import Loading from "@/app/[locale]/loading";
import { NewsletterAdmin } from "@/app/components/admin/newsletter/NewsletterAdmin";
import { Suspense } from "react";

const page = async () => {
	const data = await getNewsletter();

	if (!data) return <Loading />;

	return <Suspense fallback={<Loading />}>{<NewsletterAdmin data={data} />}</Suspense>;
};
export default page;
