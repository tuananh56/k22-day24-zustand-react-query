
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "./productService";

const useProducts = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });
};

export default useProducts;
