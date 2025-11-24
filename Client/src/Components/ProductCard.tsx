import {
  BookCopy,
  CableIcon,
  Image,
  Pencil,
  Sofa,
  Trash,
  WashingMachine,
} from "lucide-react";
import { useState } from "react";
import type { Product } from "../types/product.types";

interface ProductCardProps {
  productId: number;
  productName: string;
  category: string;
  price: number;
  description: string;
  image?: string;
  onEdit: (product: Product) => void;
  onDelete: (productId: number) => void;
}

const getIcon = (category: string) => {
  switch (category) {
    case "Electronics":
      return <CableIcon className="size-4 text-gray-600" />;
    case "Home Appliances":
      return <WashingMachine className="size-4 text-gray-600" />;
    case "Books":
      return <BookCopy className="size-4 text-gray-600" />;
    default:
      return <Sofa className="size-4 text-gray-600" />;
  }
};

const ProductCard = ({
  productId,
  productName,
  category,
  price,
  description,
  image,
  onEdit,
  onDelete,
}: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleEditClick = () => {
    onEdit({
      id: productId,
      name: productName,
      categoryId: parseInt(category),
      price,
      description,
    });
  };
  const handleDeleteClick = () => {
    onDelete(productId);
  };

  return (
    <div
      className="relative w-55  bg-gray-100 shadow-lg rounded-lg flex flex-col p-4 overflow-visible transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex justify-end items-center gap-2 mb-2">
        {getIcon(category)}
        <p className="text-xs flex-1/2">{category}</p>
        <div className="p-1.5 bg-blue-600 rounded-full">
          <Pencil
            className="size-3.5 text-white cursor-pointer"
            onClick={handleEditClick}
          />
        </div>
        <div className="p-1.5 bg-red-500 rounded-full">
          <Trash
            className="size-4 text-white cursor-pointer"
            onClick={handleDeleteClick}
          />
        </div>
      </div>
      <div className="w-full h-40 rounded-lg mb-2 border flex justify-center items-center overflow-hidden bg-white">
        <img src={image} className="size-30 text-white" />
      </div>

      <div>
        <p className="text-lg font-semibold">
          {productName.length > 18
            ? `${productName.substring(0, 18)}...`
            : productName}
        </p>
        <p className="text-md font-semibold">{`Rs ${price}`}</p>
      </div>

      {/* Hover Description */}
      <div
        className={`absolute left-7 top-14 mt-2 w-50 p-3 bg-white rounded-md shadow transition-all duration-300 z-20
          ${
            isHovered
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-2 pointer-events-none"
          }
        `}
      >
        <p className="text-lg/5 font-semibold mb-1 ">{productName}</p>
        <div className="flex justify-between items-center mb-2 mr-2">
          <p className="text-sm text-gray-500">{category}</p>
          <p className="text-sm font-semibold">{`Rs.${price}`}</p>
        </div>
        <p className="text-xs text-gray-600 mb-1">{description}</p>
      </div>
    </div>
  );
};

export default ProductCard;
