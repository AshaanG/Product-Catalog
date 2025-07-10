import { useState } from "react";
import { useCategoryStore } from "../store/useCategoryStore";
import { useProductStore } from "../store/useProductStore";
import toast from "react-hot-toast";
import type {
  CreateProductRequest,
  Product,
  UpdateProductRequest,
} from "../types/product.types";

interface ProductFormProps {
  onClose: () => void;
  productToEdit?: Product;
}

const ProductForm = ({ onClose, productToEdit }: ProductFormProps) => {
  const { categories } = useCategoryStore();
  const { createNewProduct, updateProduct } = useProductStore();

  const [formData, setFormData] = useState({
    name: productToEdit?.name || "",
    description: productToEdit?.description || "",
    price: productToEdit?.price?.toString() || "",
    categoryId: productToEdit?.categoryId?.toString() || "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { name, description, price, categoryId } = formData;
    if (!name || !description || !price || !categoryId) {
      toast.error("All fields are required");
      return;
    }
    try {
      if (productToEdit) {
        const payload: UpdateProductRequest = {
          name,
          description,
          price: parseFloat(price),
          categoryId: parseInt(categoryId),
        };
        await updateProduct(productToEdit.id, payload);
      } else {
        const payload: CreateProductRequest = {
          name,
          description,
          price: parseFloat(price),
          categoryId: parseInt(categoryId),
        };
        await createNewProduct(payload);
      }
      onClose();
    } catch {
      toast.error("Something went wrong");
    }
  };

  return (
    <dialog id="product_modal" className="modal modal-open">
      <div className="modal-box">
        <h2 className="text-xl mb-4 font-semibold">
          {productToEdit ? "Edit Product" : "Add New Product"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            type="text"
            placeholder="Product name"
            className="input input-bordered w-full"
            value={formData.name}
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="Description"
            className="textarea textarea-bordered w-full"
            value={formData.description}
            onChange={handleChange}
          />

          <div className="relative">
            {formData.price && (
              <span className="absolute z-50 inset-y-0 left-3 flex items-center text-gray-500 text-sm pointer-events-none">
                Rs.
              </span>
            )}
            <input
              name="price"
              type="number"
              placeholder="Price"
              className={`input input-bordered w-full ${
                formData.price ? "pl-8" : ""
              }`}
              value={formData.price}
              onChange={handleChange}
            />
          </div>

          <select
            name="categoryId"
            className="select select-bordered w-full"
            value={formData.categoryId}
            onChange={handleChange}
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          <div className="modal-action">
            <button type="submit" className="btn btn-primary">
              {productToEdit ? "Save" : "Create"}
            </button>
            <form method="dialog">
              <button type="button" className="btn" onClick={onClose}>
                Cancel
              </button>
            </form>
          </div>
        </form>
      </div>
    </dialog>
  );
};

export default ProductForm;
