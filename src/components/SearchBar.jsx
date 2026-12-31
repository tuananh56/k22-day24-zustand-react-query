
import useProductStore from "../stores/useProductStore";

function SearchBar() {
  const searchText = useProductStore(
    (state) => state.searchText
  );

  const setSearchText = useProductStore(
    (state) => state.setSearchText
  );

  return (
    <input
      type="text"
      placeholder="Tìm kiếm sản phẩm..."
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
      className="bg-white px-4 py-3 border border-gray-300 focus:border-blue-500 rounded-xl outline-none w-full"
    />
  );
}

export default SearchBar;
