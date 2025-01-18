import { getProductDetail } from "@/actions/db/getProductDetail";
import Loading from "@/app/[locale]/loading";
import { Product } from "@/app/components/product/Product";
import { redirect } from "next/navigation";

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
	if (!detailData) {
		redirect("/not-found");
	}

	return <Product data={detailData} />;
};
export default page;
