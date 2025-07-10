import { useEffect, useRef, useState } from "react";
import { useCategoryStore } from "../store/useCategoryStore";
import { useProductStore } from "../store/useProductStore";
import { Check, ListFilter } from "lucide-react";

const CategoryFilterComponent = () => {
  const { categories } = useCategoryStore();
  const { categoryId, setCategoryId } = useProductStore();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleSelect = (id?: number) => {
    setCategoryId(id);
    setOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative">
      <ListFilter
        className="cursor-pointer text-gray-500"
        onClick={() => setOpen(!open)}
      />
      
      {open && (
        <ul className="absolute right-0 top-8 z-50 mt-2 bg-white shadow-md rounded w-55 max-h-60 overflow-auto flex flex-col ">
          <li
            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
            onClick={() => handleSelect(undefined)}
          >
            <div className="flex items-center">
              <div>All Categories</div>
              {categoryId == undefined && (
                <>
                  <div className="flex-1/3 " />
                  <Check className="text-green-400 size-4" />
                </>
              )}
            </div>
          </li>
          <hr className="my-0.5 w-11/12 self-center text-gray-200" />
          {categories.map((category, index) => (
            <>
              <li
                key={category.id}
                className="my-0.5 px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center"
                onClick={() => handleSelect(category.id)}
              >
                {category.name}
                {categoryId === category.id && (
                  <>
                    <div className="flex-1/3 " />
                    <Check className="text-green-400 size-4" />
                  </>
                )}
              </li>
              {index < categories.length - 1 && (
                <hr className="w-11/12 self-center text-gray-200" />
              )}
            </>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CategoryFilterComponent;
