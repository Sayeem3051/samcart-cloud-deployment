"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Category, Product } from "@/lib/products";
import { ProductCard } from "@/components/ui/ProductCard";

type ShopExperienceProps = {
  products: Product[];
  categories: Category[];
  brands: string[];
  priceBounds: { min: number; max: number };
};

type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

const PAGE_SIZE = 8;

export function ShopExperience({
  products,
  categories,
  brands,
  priceBounds,
}: ShopExperienceProps) {
  const [query, setQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(priceBounds.max);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>("featured");
  const [page, setPage] = useState(1);

  const toggleCategory = (slug: string) => {
    setPage(1);
    setSelectedCategories((current) =>
      current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug],
    );
  };

  const toggleBrand = (brand: string) => {
    setPage(1);
    setSelectedBrands((current) =>
      current.includes(brand)
        ? current.filter((item) => item !== brand)
        : [...current, brand],
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMaxPrice(priceBounds.max);
    setMinRating(0);
    setInStockOnly(false);
    setQuery("");
    setPage(1);
  };

  const filtered = useMemo(() => {
    let result = products.filter((product) => {
      const matchesQuery = product.title
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.categorySlug);
      const matchesBrand =
        selectedBrands.length === 0 || selectedBrands.includes(product.brand);
      const matchesPrice = product.price <= maxPrice;
      const matchesRating = product.rating >= minRating;
      const matchesAvailability =
        !inStockOnly || product.availability === "in-stock";

      return (
        matchesQuery &&
        matchesCategory &&
        matchesBrand &&
        matchesPrice &&
        matchesRating &&
        matchesAvailability
      );
    });

    if (sort === "price-asc") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [
    products,
    query,
    selectedCategories,
    selectedBrands,
    maxPrice,
    minRating,
    inStockOnly,
    sort,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const activeFilterCount =
    selectedCategories.length +
    selectedBrands.length +
    (maxPrice < priceBounds.max ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  return (
    <div className="shell grid gap-10 py-10 lg:grid-cols-[260px_1fr]">
      <aside className="space-y-8">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-medium text-ink">Filters</p>
            {activeFilterCount > 0 && (
              <button
                onClick={clearFilters}
                className="text-xs font-medium text-forest hover:underline"
              >
                Clear all
              </button>
            )}
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-medium text-ink">Category</p>
          <div className="space-y-2">
            {categories.map((category) => (
              <label
                key={category.slug}
                className="flex items-center gap-2 text-sm text-slate"
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category.slug)}
                  onChange={() => toggleCategory(category.slug)}
                  className="h-4 w-4 rounded border-line text-forest focus:ring-forest"
                />
                {category.title}
              </label>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-medium text-ink">Brand</p>
          <div className="space-y-2">
            {brands.map((brand) => (
              <label
                key={brand}
                className="flex items-center gap-2 text-sm text-slate"
              >
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => toggleBrand(brand)}
                  className="h-4 w-4 rounded border-line text-forest focus:ring-forest"
                />
                {brand}
              </label>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-medium text-ink">
            Max price: <span className="text-muted">${maxPrice}</span>
          </p>
          <input
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            value={maxPrice}
            onChange={(event) => {
              setPage(1);
              setMaxPrice(Number(event.target.value));
            }}
            className="w-full accent-forest"
          />
        </div>

        <div>
          <p className="mb-3 text-sm font-medium text-ink">Minimum rating</p>
          <div className="flex gap-2">
            {[0, 4, 4.5].map((rating) => (
              <button
                key={rating}
                onClick={() => {
                  setPage(1);
                  setMinRating(rating);
                }}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                  minRating === rating
                    ? "border-forest bg-forest text-white"
                    : "border-line text-slate hover:border-forest hover:text-forest"
                }`}
              >
                {rating === 0 ? "Any" : `${rating}+`}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm text-slate">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(event) => {
                setPage(1);
                setInStockOnly(event.target.checked);
              }}
              className="h-4 w-4 rounded border-line text-forest focus:ring-forest"
            />
            In stock only
          </label>
        </div>
      </aside>

      <div className="space-y-6">
        <div className="flex flex-col gap-4 rounded-[1.25rem] border border-line bg-surface p-4 md:flex-row md:items-center md:justify-between">
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setPage(1);
              setQuery(event.target.value);
            }}
            placeholder="Search products..."
            className="h-11 w-full rounded-xl2 border border-line px-4 text-sm outline-none focus:border-forest md:max-w-xs"
          />
          <div className="flex items-center gap-3">
            <p className="text-sm text-muted">{filtered.length} results</p>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortOption)}
              className="h-11 rounded-xl2 border border-line bg-surface px-3 text-sm text-slate outline-none focus:border-forest"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {paginated.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {paginated.map((product) => (
                <motion.div
                  key={product.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="h-full"
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="rounded-[1.5rem] border border-dashed border-line bg-surface p-16 text-center">
            <p className="text-lg font-medium text-ink">
              No products match these filters
            </p>
            <p className="mt-2 text-sm text-muted">
              Try adjusting or clearing your filters to see more results.
            </p>
            <button
              onClick={clearFilters}
              className="mt-6 rounded-xl2 bg-forest px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-0.5"
            >
              Clear filters
            </button>
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-4">
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (pageNumber) => (
                <button
                  key={pageNumber}
                  onClick={() => setPage(pageNumber)}
                  className={`h-9 w-9 rounded-full text-sm font-medium transition ${
                    page === pageNumber
                      ? "bg-forest text-white"
                      : "border border-line text-slate hover:border-forest hover:text-forest"
                  }`}
                >
                  {pageNumber}
                </button>
              ),
            )}
          </div>
        )}
      </div>
    </div>
  );
}
