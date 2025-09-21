// Assignment 3 - React Version
// Student: Victoria Lefevre
// AltSchool Africa - Frontend Development

import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(6);
  const [cart, setCart] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const productsData = [
    {
      id: 1,
      name: "Red Bench",
      price: 3.89,
      category: "landmarks",
      image:
        "https://images.unsplash.com/photo-1717585465266-96cf034d9787?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 2,
      name: "Egg Balloon",
      price: 93.89,
      category: "nature",
      image:
        "https://images.unsplash.com/photo-1614983264284-bb3d23e1209e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 3,
      name: "Architecture",
      price: 101.0,
      category: "landmarks",
      image:
        "https://images.unsplash.com/photo-1486718448742-163732cd1544?w=300&h=200&fit=crop",
    },
    {
      id: 4,
      name: "Man",
      price: 100.0,
      category: "people",
      image:
        "https://images.unsplash.com/photo-1464746133101-a2c3f88e0dd9?q=80&w=1143&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 5,
      name: "Food Delight",
      price: 45.5,
      category: "food",
      image:
        "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=300&h=200&fit=crop",
    },
    {
      id: 6,
      name: "City View",
      price: 78.2,
      category: "cities",
      image:
        "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=300&h=200&fit=crop",
    },
    {
      id: 7,
      name: "Pet Portrait",
      price: 25.99,
      category: "pets",
      image:
        "https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=200&fit=crop",
    },
    {
      id: 8,
      name: "Premium Landscape",
      price: 150.0,
      category: "premium",
      image:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop",
    },
    {
      id: 9,
      name: "Mountain View",
      price: 67.5,
      category: "nature",
      image:
        "https://images.unsplash.com/photo-1615809265087-1416ccddd6ab?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  useEffect(() => {
    setAllProducts(productsData);
    setFilteredProducts(productsData);
  }, []);

  // Apply filters and sort when states change
  useEffect(() => {
    let filtered = allProducts;

    // Category filter
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((product) =>
        selectedCategories.includes(product.category)
      );
    }

    // Price filter
    const min = parseFloat(minPrice) || 0;
    const max = parseFloat(maxPrice) || Infinity;
    filtered = filtered.filter(
      (product) => product.price >= min && product.price <= max
    );

    // Sort
    let sortedProducts = [...filtered];
    switch (sortBy) {
      case "price-low":
        sortedProducts.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        sortedProducts.sort((a, b) => b.price - a.price);
        break;
      case "name":
        sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // Maintain original order
        break;
    }

    setFilteredProducts(sortedProducts);
    setCurrentPage(1); // Reset to page 1 on filter/sort
  }, [selectedCategories, minPrice, maxPrice, sortBy, allProducts]);

  const addFeaturedToCart = () => {
    const featuredProduct = {
      id: "featured",
      name: "Samurai King Resting",
      price: 1078.0,
    };

    setCart([...cart, featuredProduct]);
    alert("Samurai King Resting added to cart!");
  };

  const addToCart = (productId) => {
    const product = allProducts.find((item) => item.id === productId);

    if (product) {
      setCart([...cart, product]);
      alert(product.name + " added to cart!");
    }
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setMinPrice("");
    setMaxPrice("");
    setSortBy("default");
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  // Dynamic pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, filteredProducts.length);
  const productsToShow = filteredProducts.slice(startIndex, endIndex);

  // Handle category change
  const handleCategoryChange = (e) => {
    const value = e.target.value;
    if (e.target.checked) {
      setSelectedCategories([...selectedCategories, value]);
    } else {
      setSelectedCategories(selectedCategories.filter((cat) => cat !== value));
    }
  };

  return (
    <div className="App">
      <header className="header">
        <div className="logo">BEJAMAS.</div>
        <div className="cart-section">
          <span className="cart-icon">🛒</span>
          <span className="cart-count" id="cartCount">
            {cart.length}
          </span>
        </div>
      </header>

      <section className="featured-section">
        <div className="container">
          <div className="featured-product">
            <div className="featured-image-container">
              <div className="photo-of-day-label">Photo of the day</div>
              <img
                src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=600&h=400&fit=crop"
                alt="Samurai King Resting"
                className="featured-image"
              />
            </div>

            <div className="featured-details">
              <h1 className="featured-title">Samurai King Resting</h1>
              <p className="featured-price">$1,078.00</p>

              <div className="about-section">
                <h3>About the Samurai King Resting</h3>
                <div className="category-tag">Pets</div>
                <p>
                  So how did the classical Latin become so incoherent? According
                  to McClintock, a 15th century typesetter likely scrambled part
                  of Cicero's De Finibus in order to provide placeholder text to
                  mockup various fonts for a type specimen book. So how did the
                  classical Latin become so incoherent? According to McClintock,
                  a 15th century typesetter likely scrambled part of Cicero's De
                  Finibus in order to provide placeholder text to mockup various
                  fonts for a type specimen book. So how did the classical Latin
                  become so incoherent? According to McClintock.
                </p>
              </div>

              <div className="also-buy-section">
                <h3>People also buy</h3>
                <div className="also-buy-items">
                  <img
                    src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=80&h=60&fit=crop"
                    alt="Red Bench"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=80&h=60&fit=crop"
                    alt="Egg Balloon"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1486718448742-163732cd1544?w=80&h=60&fit=crop"
                    alt="Architecture"
                  />
                </div>
              </div>

              <div className="details-section">
                <h3>Details</h3>
                <p>
                  Size: 1020 x 1020 pixel
                  <br />
                  Size: 15.15 x 15.15 cm
                </p>
              </div>

              <button className="add-to-cart-btn" onClick={addFeaturedToCart}>
                ADD TO CART
              </button>
            </div>
          </div>
        </div>
      </section>

      <main className="main-content">
        <div className="container">
          <div className="content-layout">
            <aside className="sidebar">
              <div className="filter-group">
                <h3>Category</h3>
                <div class="filter-options">
                  <label className="filter-option">
                    <input
                      type="checkbox"
                      value="people"
                      checked={selectedCategories.includes("people")}
                      onChange={handleCategoryChange}
                    />
                    <span>People</span>
                  </label>
                  <label className="filter-option">
                    <input
                      type="checkbox"
                      value="premium"
                      checked={selectedCategories.includes("premium")}
                      onChange={handleCategoryChange}
                    />
                    <span>Premium</span>
                  </label>
                  <label className="filter-option">
                    <input
                      type="checkbox"
                      value="pets"
                      checked={selectedCategories.includes("pets")}
                      onChange={handleCategoryChange}
                    />
                    <span>Pets</span>
                  </label>
                  <label className="filter-option">
                    <input
                      type="checkbox"
                      value="food"
                      checked={selectedCategories.includes("food")}
                      onChange={handleCategoryChange}
                    />
                    <span>Food</span>
                  </label>
                  <label className="filter-option">
                    <input
                      type="checkbox"
                      value="landmarks"
                      checked={selectedCategories.includes("landmarks")}
                      onChange={handleCategoryChange}
                    />
                    <span>Landmarks</span>
                  </label>
                  <label className="filter-option">
                    <input
                      type="checkbox"
                      value="cities"
                      checked={selectedCategories.includes("cities")}
                      onChange={handleCategoryChange}
                    />
                    <span>Cities</span>
                  </label>
                  <label className="filter-option">
                    <input
                      type="checkbox"
                      value="nature"
                      checked={selectedCategories.includes("nature")}
                      onChange={handleCategoryChange}
                    />
                    <span>Nature</span>
                  </label>
                </div>
              </div>

              <div className="filter-group">
                <h3>Price range</h3>
                <div className="price-inputs">
                  <input
                    type="text"
                    placeholder="$20"
                    id="minPrice"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="$100"
                    id="maxPrice"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                  />
                </div>
                <button className="clear-btn" onClick={clearAllFilters}>
                  CLEAR
                </button>
              </div>
            </aside>

            <section className="products-section">
              <div className="section-header">
                <h2>
                  Photography /{" "}
                  <span className="italic-text">Premium Photos</span>
                </h2>
                <div className="sort-options">
                  <select
                    id="sortBy"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="default">Sort by</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name</option>
                  </select>
                </div>
              </div>

              <div className="products-grid" id="productsGrid">
                {productsToShow.map((product) => (
                  <div key={product.id} className="product-card">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="product-image"
                    />
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-price">${product.price.toFixed(2)}</p>
                    <button
                      className="add-to-cart-btn"
                      onClick={() => addToCart(product.id)}
                    >
                      ADD TO CART
                    </button>
                  </div>
                ))}
              </div>

              <div className="pagination">
                <button className="prev-btn" onClick={goToPreviousPage}>
                  ‹
                </button>
                {pageNumbers.map((number) => (
                  <button
                    key={number}
                    className={
                      currentPage === number ? "page-btn active" : "page-btn"
                    }
                    onClick={() => setCurrentPage(number)}
                  >
                    {number}
                  </button>
                ))}
                <button className="next-btn" onClick={goToNextPage}>
                  ›
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
