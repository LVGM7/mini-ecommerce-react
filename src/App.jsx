import { useState, useEffect } from "react";
import ProductCard from "./components/ProductCard";
import CategoryFilter from "./components/CategoryFilter";
import SearchBar from "./components/SearchBar";
import DiscountFilter from "./components/DiscountFilter";

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [onlyDiscount, setOnlyDiscount] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=100")
      .then(res => res.json())
      .then(data => {
        setProducts(data.products);
        setFilteredProducts(data.products);

        const uniqueCategories = [
          ...new Set(data.products.map(p => p.category))
        ];
        setCategories(uniqueCategories);

        setLoading(false);
      })
      .catch(() => {
        setError("Error loading products");
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let result = [...products];

    if (selectedCategory !== "all") {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (onlyDiscount) {
      result = result.filter(p => p.discountPercentage > 10);
    }

    if (search !== "") {
      result = result.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredProducts(result);
  }, [products, selectedCategory, onlyDiscount, search]);

  if (loading) return <p className="status">Loading products...</p>;
  if (error) return <p className="status">{error}</p>;

  return (
    <div className="container">
      <h1> Mini Ecommerce</h1>

      <div className="filters">
        <SearchBar search={search} setSearch={setSearch} />

        <CategoryFilter
          categories={categories}
          setSelectedCategory={setSelectedCategory}
        />

        <DiscountFilter
          onlyDiscount={onlyDiscount}
          setOnlyDiscount={setOnlyDiscount}
        />
      </div>

      <div className="products">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default App;