import { SearchIcon } from "lucide-react";

export const HeaderSearch = () => {
  return (
    <div className="relative w-full">
      <input
        type="search"
        placeholder="O que você procura?"
        className="bg-base-200 w-full px-10 py-2 pl-10 rounded-sm border border-base-200 outline-0 focus:border-primary focus:ring-1 focus:ring-primary"
      />
      <SearchIcon className="absolute left-2 top-1/2 -translate-y-1/2 text-base-content/70" />
    </div>
  );
};
