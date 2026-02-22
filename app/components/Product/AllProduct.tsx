import { getProductListApi } from "../../serverApis/productListApi";
import ProductListCard from "./ProductListCard";

interface AllProductProps {
  searchQuery?: string;
  category?: string;
  sortBy?: string;
}

export default async function AllProduct({
  searchQuery = "",
  category = "",
  sortBy = "1",
}: AllProductProps) {
    const products = await getProductListApi({
    searchQuery,
    category,
    sortBy,
  });

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {products.length === 0 ? (
        <p className="col-span-full py-12 text-center text-gray-500">
          No products found.
        </p>
      ) : (
        products.map((product, index) => (
          <ProductListCard key={product.id} product={product} index={index} />
        ))
      )}
    </div>
  );
}
