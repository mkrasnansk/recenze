import { EditProduct } from "@/app/components/profile/reviews/edit/EditProduct";

const page = async ({ params }) => {
	console.log(params.id, "params.id");

	return <EditProduct id={params.id} />;
};
export default page;
