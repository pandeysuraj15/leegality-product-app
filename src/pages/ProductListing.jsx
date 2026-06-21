import { useEffect, useState } from "react";
import Header from "../components/Header";
import Filters from "../components/Filters";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import { useSearchParams } from "react-router-dom";
import useDebounce from "../hooks/useDebounce";
import { getProducts, getCategories } from "../api/productApi";

export default function ProductListing() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 400);
  const limit = 8;

  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    category: searchParams.get("category") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    brands: searchParams.get("brands")?.split(",") || [],
  });

  const [allProducts, setAllProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const data = await getProducts({
        limit: 100,
        skip: 0,
      });

      setAllProducts(data.products);

      let result = data.products;
      if (debouncedSearch) {
        result = result.filter((p) =>
          p.title.toLowerCase().includes(debouncedSearch.toLowerCase())
        );
      }

      if (filters.category) {
        result = result.filter((p) => p.category === filters.category);
      }

      if (filters.minPrice) {
        result = result.filter((p) => p.price >= Number(filters.minPrice));
      }

      if (filters.maxPrice) {
        result = result.filter((p) => p.price <= Number(filters.maxPrice));
      }

      if (filters.brands.length) {
        result = result.filter((p) => filters.brands.includes(p.brand));
      }

      setProducts(result);
    } catch (error) {
      console.log(error);
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCategories().then((res) => setCategories(res));
    fetchProducts();
    setPage(1);
  }, [filters, debouncedSearch]);

  const start = (page - 1) * limit;

  const visibleProducts = products.slice(start, start + limit);

  return (
    <>
      <Header />

      <div className="layout">
        <Filters
          categories={categories}
          products={products}
          filters={filters}
          setFilters={setFilters}
          setSearchParams={setSearchParams}
          search={search}
          setSearch={setSearch}
        />

        <div className="content">
          <h2>Products</h2>

          {loading && <p>Loading...</p>}

          {error && <p>{error}</p>}

          <div className="grid">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Pagination page={page} setPage={setPage} total={products.length} />
        </div>
      </div>
    </>
  );
}
