import { getCompany } from "@/actions/db/getCompany";
import { getProductDetail } from "@/actions/db/getProductDetail";
import Loading from "@/app/[locale]/loading";
import { ProductContainer } from "@/app/components/product/ProductContainer";
import { redirect } from "next/navigation";
import { Suspense } from "react";

const fetchDetail = async (id) => {
  try {
    const res = await getProductDetail(id);

    return !!res.length ? res : false;
  } catch (error) {
    return false;
  }
};

const page = async ({ params }) => {
  const detailData = await fetchDetail(params.id);
  console.log(detailData);
  
  const company = await getCompany(detailData[0].companyId);

  if (!detailData) {
    redirect("/");
  }

  return (
    <Suspense fallback={<Loading />}>
      {detailData && (
        <ProductContainer data={{ ...detailData[0], company: company.name }} />
      )}
    </Suspense>
  );
};
export default page;
