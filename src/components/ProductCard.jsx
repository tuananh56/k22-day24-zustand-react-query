
import useProductStore from "../stores/useProductStore";

function ProductCard({ product }) {
  const favoriteIds = useProductStore(
    (state) => state.favoriteIds
  );

  const toggleFavorite = useProductStore(
    (state) => state.toggleFavorite
  );

  const isFavorite = favoriteIds.includes(product.id);

  return (
    <div className="bg-white shadow hover:shadow-lg rounded-xl overflow-hidden transition">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h3 className="min-h-12 font-semibold line-clamp-2">
          {product.title}
        </h3>

        <p className="mt-3 font-bold text-blue-600 text-lg">
          ${product.price.toFixed(2)}
        </p>

        <button
          onClick={() => toggleFavorite(product.id)}
          className={`mt-4 w-full rounded-lg px-4 py-2 font-medium ${
            isFavorite
              ? "bg-pink-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {isFavorite ? "♥ Đã yêu thích" : "♡ Yêu thích"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
