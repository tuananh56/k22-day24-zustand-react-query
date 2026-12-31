
import useProducts from "../services/useProducts";

function ProductSummary() {
  const { data: products, isLoading, isError } = useProducts();

  if (isLoading) {
    return <p>Đang tải số lượng sản phẩm...</p>;
  }

  if (isError) {
    return <p>Không thể tải thông tin sản phẩm.</p>;
  }

  return (
    <div className="bg-white shadow p-4 rounded-xl">
      <h2 className="font-semibold text-lg">
        Tóm tắt sản phẩm
      </h2>

      <p className="mt-2 text-gray-600">
        Tổng số sản phẩm:{" "}
        <span className="font-bold text-blue-600">
          {products.length}
        </span>
      </p>
    </div>
  );
}

export default ProductSummary;
