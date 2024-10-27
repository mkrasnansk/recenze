import { CategoriesContainer } from "@/app/components/categories/CategoriesContainer";
import HomeContainer from "@/app/components/home/HomeContainer";

export default function Home() {
  return (
    <div className="flex flex-col gap-2 ">
      <div>
        <CategoriesContainer />
      </div>
      <div>
        <HomeContainer />
      </div>
    </div>
  );
}
