import { Input } from "@/components/ui/input";
import { SearchIcon } from "lucide-react";

interface Props {
  disabled?: boolean;
}

export const SearchInput = ({ disabled }: Props) => {
  return (
    <div className="flex items-center gap-2 w-full">
      <div className="relative w-full">
        <SearchIcon className="absolute top-5 right-4 z-20 -translate-y-1/2 size-5 text-neutral-500" />
        <Input
          placeholder="Search Products..."
          disabled={disabled}
          className="px-6 "
        />
      </div>

      {/* TODO: View All Categories button */}
      {/* TODO: View All Library button */}
    </div>
  );
};
