import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchProducts } from "./services/productApi";
import { useState, useEffect, useRef } from "react";
import ProductCard from "./Components/ProductCard";
import ProductSkeleton from "./Components/ProductSkeleton";
import SearchBar from "./Components/SearchBar";
import SortSelect from "./Components/SortSelect";
import { useDebounce } from "./hooks/useDebounce";

export default function App() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const debouncedSearch = useDebounce(search);
  const loadMoreRef = useRef(null);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetchingNextPage,
    isError,
  } = useInfiniteQuery({
    queryKey: ["products", debouncedSearch, sort],
    queryFn: fetchProducts,
    getNextPageParam: (lastPage, pages) =>
      pages.length * 12 < lastPage.total ? pages.length : undefined,
  });

  useEffect(() => {
    if (!loadMoreRef.current || !hasNextPage) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) fetchNextPage();
    });

    observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage]);

  if (isError)
    return (
      <p className="text-center text-red-500 mt-10">
        Failed to load products
      </p>
    );

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200">    
        <header className="bg-white/80 backdrop-blur sticky top-0 z-20 border-b">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-800">
               Product Store
            </h1>
    
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <SearchBar value={search} onChange={setSearch} />
              <SortSelect value={sort} onChange={setSort} />
            </div>
          </div>
        </header>
    
     
        <main className="max-w-7xl mx-auto px-4 py-8">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
           
            {isLoading &&
              Array.from({ length: 8 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))}
    
            {/* Products */}
            {data?.pages.map((page) =>
              page.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
    
          
            {isFetchingNextPage &&
              Array.from({ length: 4 }).map((_, i) => (
                <ProductSkeleton key={`loading-${i}`} />
              ))}
          </div>
    
          
          <div ref={loadMoreRef} className="h-16" />
    
         
          {!hasNextPage && !isLoading && (
            <p className="text-center text-sm text-gray-500 mt-10">
               You’ve reached the end of the list
            </p>
          )}
        </main>
      </div>
    );
          }