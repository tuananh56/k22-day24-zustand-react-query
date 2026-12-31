
import useProductStore from "../stores/useProductStore";

function FavoriteCount() {
  const favoriteIds = useProductStore(
    (state) => state.favoriteIds
  );

  return (
    <div className="bg-pink-50 px-4 py-2 rounded-lg text-pink-700">
      Sản phẩm yêu thích:{" "}
      <span className="font-bold">
        {favoriteIds.length}
      </span>
    </div>
  );
}

export default FavoriteCount;
