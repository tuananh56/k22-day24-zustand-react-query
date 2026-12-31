
import SearchBar from "./components/SearchBar";
import FilterButtons from "./components/FilterButtons";
import FavoriteCount from "./components/FavoriteCount";
import ProductSummary from "./components/ProductSummary";
import ProductList from "./components/ProductList";

function App() {
  return (
    <div className="bg-gray-100 px-4 py-8 min-h-screen">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="font-bold text-gray-800 text-3xl">
            Product Store
          </h1>

          <p className="mt-2 text-gray-500">
            Quản lý và tìm kiếm sản phẩm yêu thích
          </p>
        </header>

        {/* Summary */}
        <div className="mb-6">
          <ProductSummary />
        </div>

        {/* Search */}
        <div className="mb-6">
          <SearchBar />
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <FilterButtons />
          <FavoriteCount />
        </div>

        {/* Products */}
        <ProductList />

      </div>
    </div>
  );
}

export default App;
