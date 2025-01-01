import { getCompany } from "@/actions/db/getCompany";
import { getProductDetail } from "@/actions/db/getProductDetail";
import Loading from "@/app/[locale]/loading";
import { Product } from "@/app/components/product/Product";
import { redirect } from "next/navigation";
import { Suspense } from "react";

const fetchDetail = async (id) => {
	try {
		const res = await getProductDetail(id);
		return res;
	} catch (error) {
		return false;
	}
};

const page = async ({ params }) => {
	const detailData = await fetchDetail(params.id);

	return <Suspense fallback={<Loading />}>{detailData && <Product data={detailData} />}</Suspense>;
};
export default page;
