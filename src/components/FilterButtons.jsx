
import useProductStore from "../stores/useProductStore";

function FilterButtons() {
  const filter = useProductStore((state) => state.filter);
  const setFilter = useProductStore((state) => state.setFilter);

  return (
    <div className="flex gap-3">
      <button
        onClick={() => setFilter("all")}
        className={`rounded-lg px-5 py-2 font-medium ${
          filter === "all"
            ? "bg-blue-600 text-white"
            : "bg-white text-gray-700 border"
        }`}
      >
        Tất cả
      </button>

      <button
        onClick={() => setFilter("favorites")}
        className={`rounded-lg px-5 py-2 font-medium ${
          filter === "favorites"
            ? "bg-blue-600 text-white"
            : "bg-white text-gray-700 border"
        }`}
      >
        Yêu thích
      </button>
    </div>
  );
}

export default FilterButtons;
