import { CategoriesContainer } from "@/app/components/categories/CategoriesContainer";
import { SearchContainer } from "@/app/components/search/SearchContainer";

export default function page() {
  return (
    <div className="flex flex-col gap-2 w-full items-center">
      <CategoriesContainer />
      <SearchContainer />
    </div>
  );
}
