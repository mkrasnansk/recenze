import { EditProduct } from "@/app/components/profile/reviews/edit/EditProduct";

const page = async ({ params }) => {
	return <EditProduct id={params.id} />;
};
export default page;
