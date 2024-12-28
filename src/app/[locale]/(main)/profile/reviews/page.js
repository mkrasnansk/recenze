import { getUserReviewsById } from "@/actions/db/user/getReviews";
import Loading from "@/app/[locale]/loading";
import { getSession } from "@/app/api/auth/auth";
import { UserReviews } from "@/app/components/profile/reviews/UserReviews";
import { Suspense } from "react";

const page = async () => {
	const session = await getSession();
	const data = !!session?.id ? await getUserReviewsById(session.id) : [];
	console.log(!!session?.id);

	if (!data) return <Loading />;

	return <Suspense fallback={<Loading />}>{<UserReviews data={data} />}</Suspense>;
};
export default page;
