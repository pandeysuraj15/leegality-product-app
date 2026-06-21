import { FiSearch } from "react-icons/fi";

export default function Filters({
  categories,
  products,
  filters,
  setFilters,
  setSearchParams,
  search,
  setSearch,
}) {
  const brands = [
    ...new Set(products.map((p) => p.brand).filter(Boolean)),
  ].sort();

  const update = (key, value) => {
    const updated = {
      ...filters,

      [key]: value,
    };

    setFilters(updated);

    const params = {};

    if (updated.category) params.category = updated.category;

    if (updated.minPrice) params.minPrice = updated.minPrice;

    if (updated.maxPrice) params.maxPrice = updated.maxPrice;

    if (updated.brands.length) params.brands = updated.brands.join(",");

    setSearchParams(params);
  };

  return (
    <div className="filters">
      <div className="sidebar-search">
        <FiSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="filter-section"></div>
      <h4>Categories</h4>

      {categories.map((cat) => (
        <label key={cat.slug}>
          <input
            type="checkbox"
            checked={filters.category === cat.slug}
            onChange={() =>
              update("category", filters.category === cat.slug ? "" : cat.slug)
            }
          />

          {cat.name}
        </label>
      ))}

      <div className="filter-section"></div>
      <h4>Price Range</h4>

      <div className="price-row">
        <input
          placeholder="Min"
          value={filters.minPrice}
          onChange={(e) => update("minPrice", e.target.value)}
        />

        <input
          placeholder="Max"
          value={filters.maxPrice}
          onChange={(e) => update("maxPrice", e.target.value)}
        />
      </div>

      <button className="apply-btn" onClick={() => update("apply", true)}>
        Apply
      </button>

      <div className="filter-section"></div>
      <h4>Brands</h4>

      {brands.map((brand) => (
        <label className="filter-item" key={brand}>
          <input
            type="checkbox"
            checked={filters.brands.includes(brand)}
            onChange={(e) => {
              let updated;

              if (e.target.checked) updated = [...filters.brands, brand];
              else updated = filters.brands.filter((b) => b !== brand);

              update("brands", updated);
            }}
          />

          {brand}
        </label>
      ))}
    </div>
  );
}
