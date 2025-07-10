import { useDebounce } from "react-haiku";
import { useProductStore } from "../store/useProductStore";
import { useEffect, useState } from "react";

const SearchComponent = () => {

    const { setSearchTerm } = useProductStore();
    const [searchValue, setSearchValue] = useState("");
    const debouncedSearchValue = useDebounce(searchValue, 500);

    useEffect(() => {
        setSearchTerm(debouncedSearchValue);
    },[debouncedSearchValue]);

  return (
    <div className="w-full max-w-md">
      <input
        type="text"
        placeholder="Search products..."
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        className="input input-bordered w-full"
      />
    </div>
  )
}

export default SearchComponent