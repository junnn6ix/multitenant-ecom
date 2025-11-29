import { Categories } from "./Categories";
import { SearchInput } from "./SearchInput";

interface Props {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any;
}

export const SearchFilters = ({ data }: Props) => {
  return (
    <div className="w-screen border-b py-4">
      <div className="mx-auto w-screens px-4 lg:px-12 flex flex-col gap-4 ">
        <div className="w-[90%] lg:w-[80%] mx-auto">
          <SearchInput disabled={false} />
        </div>
        <Categories data={data} />
      </div>
    </div>
  );
};
