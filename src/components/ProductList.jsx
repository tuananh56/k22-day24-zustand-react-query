
import useProducts from "../services/useProducts";
import useProductStore from "../stores/useProductStore";
import ProductCard from "./ProductCard";

function ProductList() {
  const { data: products, isLoading, isError, error } = useProducts();

  const searchText = useProductStore(
    (state) => state.searchText
  );

  const filter = useProductStore(
    (state) => state.filter
  );

  const favoriteIds = useProductStore(
    (state) => state.favoriteIds
  );

  if (isLoading) {
    return <p className="py-10 text-center">Đang tải...</p>;
  }

  if (isError) {
    return (
      <p className="py-10 text-red-500 text-center">
        Lỗi: {error.message}
      </p>
    );
  }

  const filteredProducts = products.filter((product) => {
    const matchSearch = product.title
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchFavorite =
      filter === "all" || favoriteIds.includes(product.id);

    return matchSearch && matchFavorite;
  });

  if (filteredProducts.length === 0) {
    return (
      <p className="py-10 text-gray-500 text-center">
        Không tìm thấy sản phẩm phù hợp.
      </p>
    );
  }

  return (
    <div className="gap-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;
