import { getProducts } from "@/actions/db/admin/getProducts";
import Loading from "@/app/[locale]/loading";
import { ProductsAdmin } from "@/app/components/admin/products/ProductsAdmin";

const page = async () => {
	const data = await getProducts();

	if (!data) return <Loading />;

	return <ProductsAdmin data={data} />;
};
export default page;
