import { useEffect, useState } from "react";
import ProductCard from "../Components/ProductCard";
import { useAuthStore } from "../store/useAuthStore";
import { useProductStore } from "../store/useProductStore";
import { CircleAlert } from "lucide-react";
import { useCategoryStore } from "../store/useCategoryStore";
import ProductForm from "../Components/ProductForm";
import type { Product } from "../types/product.types";
import DeleteConfirmationDialog from "../Components/DeleteConfirmationDialog";
import SearchComponent from "../Components/SearchComponent";
import CategoryFilterComponent from "../Components/CategoryFilterComponent";
import CustomLoader from "../Components/customLoader/CustomLoader";
import image from "../../public/images/refrigerator.jpg"

const HomePage = () => {
  const [showForm, setShowForm] = useState(false);
  const [showDialog, setDialog] = useState(false);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);
  const [productIdToDelete, setProductIdToDelete] = useState<number | null>(
    null
  );
  const { logout } = useAuthStore();
  const {
    products,
    fetchProducts,
    isLoading,
    deleteProduct,
    searchTerm,
    categoryId,
  } = useProductStore();
  const { categories, fetchCategories } = useCategoryStore();

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [searchTerm, categoryId]);

  const getCategoryName = (id: number) => {
    const category = categories.find((c) => c.id === id);
    return category ? category.name : "Unknown";
  };

  const handlelogout = async () => {
    await logout();
  };

  const handleAddProductClick = () => {
    setProductToEdit(null);
    setShowForm(true);
  };

  const handleEditProductClick = (product: Product) => {
    setProductToEdit(product);
    setShowForm(true);
  };

  const handleDeleteProductClick = async (productId: number) => {
    setProductIdToDelete(productId);
    setDialog(true);
  };

  const handleDeleteConfirmation = async () => {
    if (productIdToDelete !== null) {
      await deleteProduct(productIdToDelete);
      setProductIdToDelete(null);
      setDialog(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-start items-center p-6 relative">
      <h1 className="text-3xl font-semibold md:text-left text-center w-full  mb-4">
        Product List
      </h1>
      <div
        className="flex gap-4 items-center 
                md:absolute md:top-4 md:right-4 
                relative mb-4"
      >
        <SearchComponent />
        <CategoryFilterComponent />
        <button onClick={handleAddProductClick} className="btn btn-primary">
          Add Product
        </button>
        <button onClick={handlelogout} className="btn btn-primary">
          Sign out
        </button>
      </div>
      {/* Cards here */}
      {products.length > 0 && !isLoading ? (
        <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-4 overflow-visible relative z-10">
          {products.map((product, index) => {
            console.log(product);
            return (<ProductCard
              productId={product.id}
              category={getCategoryName(product.categoryId)}
              description={product.description}
              price={product.price}
              image={product.imageurl}
              productName={product.name}
              key={index}
              onEdit={handleEditProductClick}
              onDelete={handleDeleteProductClick}
            />)
          }

          )}
        </div>
      ) : isLoading ? (
        <div className="h-full flex-1/2 flex items-center gap-2 text-gray-700">
          <CustomLoader />
        </div>
      ) : (
        <div className="h-full flex-1/2 flex items-center gap-2 text-gray-700">
          <CircleAlert />
          <div className="text-center">No products to display</div>
        </div>
      )}

      {showForm && (
        <ProductForm
          onClose={() => {
            setShowForm(false);
            setProductToEdit(null);
          }}
          productToEdit={productToEdit ?? undefined}
        />
      )}
      {showDialog && (
        <DeleteConfirmationDialog
          onClose={() => {
            setDialog(false);
          }}
          onDelete={handleDeleteConfirmation}
        />
      )}
    </div>
  );
};

export default HomePage;
