import { Category } from "@/payload-types";
import { CategoryDropdown } from "./CategoryDropdown";

interface Props {
  data: any;
}

export const Categories = ({ data }: Props) => {
  return (
    <div className="relative">
      <div className="flex flex-nowrap items-center">
        {data.map((category: Category) => (
          <div className="" key={category.id}>
            <CategoryDropdown
              category={category}
              isActive={false}
              isNavigationHovered={false}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
