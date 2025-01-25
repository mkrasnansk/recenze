import { getProductDetail } from "@/actions/db/getProductDetail";
import Loading from "@/app/[locale]/loading";
import { getSession } from "@/app/api/auth/auth";
import { UserProductDetail } from "@/app/components/profile/reviews/detail/UserProductDetail";
import { Suspense } from "react";

const page = async ({ params }) => {
	const session = await getSession();

	console.log(session, "session");

	const productData = await getProductDetail(params.id);

	return <Suspense fallback={<Loading />}>{productData && <UserProductDetail data={productData} />}</Suspense>;
};
export default page;
