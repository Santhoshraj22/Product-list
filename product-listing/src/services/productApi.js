import axios from "axios";

const LIMIT = 12;

export const fetchProducts = async ({ pageParam = 0, queryKey }) => {
  const [, search, sort] = queryKey;
  const skip = pageParam * LIMIT;

  const url = search
    ? `https://dummyjson.com/products/search?q=${search}&limit=${LIMIT}&skip=${skip}`
    : `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`;

  const res = await axios.get(url);

  let products = res.data.products;

  if (sort === "price") {
    products = [...products].sort((a, b) => a.price - b.price);
  }

  if (sort === "name") {
    products = [...products].sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  }

  return {
    products,
    total: res.data.total,
  };
};
