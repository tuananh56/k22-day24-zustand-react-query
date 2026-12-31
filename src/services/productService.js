
const API_URL = "https://dummyjson.com/products";

export const getProducts = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Không thể tải danh sách sản phẩm!");
  }

  const data = await response.json();

  return data.products;
};
