import { CategoriesContainer } from "@/app/components/categories/CategoriesContainer";
import HomeContainer from "@/app/components/home/HomeContainer";

export default function Home() {
  return (
    <div className="flex flex-col ">
      <div>
        <HomeContainer />
      </div>
      <div className="min-h-[523px] xxs:min-h-[425px] xs:min-h-[323px] md:min-h-[228px] lg:min-h-[461px] xl:min-h-[320px]">
        <CategoriesContainer />
      </div>
    </div>
  );
}
