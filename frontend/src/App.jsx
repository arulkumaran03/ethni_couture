import React, { useState, useEffect } from "react";

const products = [
  {
    id: 1,
    name: "Kurta Set - FabIndia",
    brand: "FabIndia",
    price: "₹2,499",
    originalPrice: "₹3,499",
    discount: "30% off",
    image: "https://www.gulabidorijaipur.com/cdn/shop/products/SCL_4107.jpg?v=1649509343&width=1200",
    rating: 4.5,
    colors: ["#F59E0B", "#EF4444", "#10B981"],
    sizes: ["S", "M", "L", "XL"],
    isNew: true,
    isBestSeller: true
  },
  {
    id: 2,
    name: "Saree - Biba",
    brand: "Biba",
    price: "₹3,299",
    originalPrice: "₹4,299",
    discount: "25% off",
    image: "https://adn-static1.nykaa.com/nykdesignstudio-images/pub/media/catalog/product/b/6/b6d3c37SMUTSAV1004_3.jpg?rnd=20200526195200&tr=w-512",
    rating: 4.8,
    colors: ["#3B82F6", "#8B5CF6", "#EC4899"],
    sizes: ["Free Size"],
    isNew: false,
    isBestSeller: true
  },
  {
    id: 3,
    name: "Sherwani - Manyavar",
    brand: "Manyavar",
    price: "₹7,999",
    originalPrice: "₹9,999",
    discount: "20% off",
    image: "https://manyavar.scene7.com/is/image/manyavar/I04_0R5A3991+copy_16-09-2021-18-36:650x900?&dpr=on,2",
    rating: 4.7,
    colors: ["#000000", "#78350F", "#1E40AF"],
    sizes: ["M", "L", "XL", "XXL"],
    isNew: true,
    isBestSeller: false
  },
  {
    id: 4,
    name: "Lehenga - Global Desi",
    brand: "Global Desi",
    price: "₹6,499",
    originalPrice: "₹7,999",
    discount: "18% off",
    image: "https://amrut.co/cdn/shop/files/1141D2.jpg?v=1759504696&width=1000",
    rating: 4.9,
    colors: ["#F43F5E", "#D946EF", "#F97316"],
    sizes: ["S", "M", "L"],
    isNew: false,
    isBestSeller: true
  },
  {
    id: 5,
    name: "Anarkali Suit - W",
    brand: "W",
    price: "₹3,799",
    originalPrice: "₹4,999",
    discount: "24% off",
    image: "https://gulabojaipur.co/cdn/shop/files/TGP4417_6f8a32d7-589d-4525-bb06-9e2040caca44.jpg?v=1741601597&width=700",
    rating: 4.6,
    colors: ["#84CC16", "#06B6D4", "#6366F1"],
    sizes: ["S", "M", "L", "XL"],
    isNew: true,
    isBestSeller: false
  },
  {
    id: 6,
    name: "Dhoti Set - Tantra",
    brand: "Tantra",
    price: "₹2,999",
    originalPrice: "₹3,999",
    discount: "25% off",
    image: "https://manyavar.scene7.com/is/image/manyavar/SOSK734_312-Light+Grey.2977_21-02-2024-11-39:650x900?&dpr=on,2",
    rating: 4.3,
    colors: ["#64748B", "#475569", "#334155"],
    sizes: ["M", "L", "XL"],
    isNew: false,
    isBestSeller: true
  },
  {
    id: 7,
    name: "Palazzo Suit - Aurelia",
    brand: "Aurelia",
    price: "₹2,199",
    originalPrice: "₹2,999",
    discount: "27% off",
    image: "https://shopforaurelia.com/cdn/shop/files/23NOAS14743-606728_1.jpg?v=1722022410",
    rating: 4.4,
    colors: ["#A855F7", "#EC4899", "#F59E0B"],
    sizes: ["S", "M", "L"],
    isNew: true,
    isBestSeller: false
  },
  {
    id: 8,
    name: "Bandhgala Suit - Raymond",
    brand: "Raymond",
    price: "₹8,499",
    originalPrice: "₹10,999",
    discount: "23% off",
    image: "https://ricimelion.pk/cdn/shop/files/2_83e0e55b-912d-48ad-b8fe-3e470b8b6b75.webp?v=1737306317",
    rating: 4.7,
    colors: ["#000000", "#1E40AF", "#78350F"],
    sizes: ["M", "L", "XL", "XXL"],
    isNew: false,
    isBestSeller: true
  },
  {
    id: 1,
    name: "Kurta Set - FabIndia",
    brand: "FabIndia",
    price: "₹2,499",
    originalPrice: "₹3,499",
    discount: "30% off",
    image: "https://www.gulabidorijaipur.com/cdn/shop/products/SCL_4107.jpg?v=1649509343&width=1200",
    rating: 4.5,
    colors: ["#F59E0B", "#EF4444", "#10B981"],
    sizes: ["S", "M", "L", "XL"],
    isNew: true,
    isBestSeller: true
  }
];

const categories = [
  { name: "Kurtas", icon: "👕", count: 124 },
  { name: "Sarees", icon: "👘", count: 89 },
  { name: "Sherwanis", icon: "🎩", count: 45 },
  { name: "Lehengas", icon: "👗", count: 67 },
  { name: "Jewelry", icon: "💍", count: 112 },
  { name: "Footwear", icon: "👡", count: 78 }
];

const testimonials = [
  {
    name: "Priya Sharma",
    comment: "The lehenga I bought was absolutely stunning! Perfect for my sister's wedding.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "Rahul Patel",
    comment: "Excellent quality sherwani. Received many compliments at the reception.",
    rating: 4,
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Ananya Gupta",
    comment: "Beautiful fabric and perfect fit. Will definitely shop here again!",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/68.jpg"
  }
];

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
    // Animation effect could be added here
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === "All" || 
      product.name.toLowerCase().includes(activeCategory.toLowerCase()) || 
      product.brand.toLowerCase().includes(activeCategory.toLowerCase());
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#ffffff", color: "#333", fontFamily: "'Poppins', sans-serif" }}>
      {/* Navigation */}
      <nav style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: isScrolled ? "rgba(255, 255, 255, 0.95)" : "#ffffff",
        padding: "16px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: isScrolled ? "0 4px 12px rgba(0, 0, 0, 0.05)" : "none",
        zIndex: 1000,
        transition: "all 0.3s ease"
      }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <h1 style={{ fontSize: "24px", fontWeight: "700", color: "#be123c", marginRight: "40px" }}>
            Ethni<span style={{ color: "#e11d48" }}>Couture</span>
          </h1>
          <div style={{ display: "flex", gap: "24px" }}>
            <a href="#home" style={{ color: "#be123c", textDecoration: "none", fontWeight: "500" }}>Home</a>
            <a href="#products" style={{ color: "#be123c", textDecoration: "none", fontWeight: "500" }}>Products</a>
            <a href="#categories" style={{ color: "#be123c", textDecoration: "none", fontWeight: "500" }}>Categories</a>
            <a href="#testimonials" style={{ color: "#be123c", textDecoration: "none", fontWeight: "500" }}>Reviews</a>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div style={{ position: "relative" }}>
            <input 
              type="text" 
              placeholder="Search ethnic wear..." 
              style={{
                padding: "10px 15px",
                borderRadius: "24px",
                border: "1px solid #fda4af",
                width: "200px",
                outline: "none",
                transition: "all 0.3s ease"
              }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <span style={{ position: "absolute", right: "12px", top: "10px", color: "#be123c" }}>🔍</span>
          </div>
          <button style={{
            backgroundColor: "transparent",
            border: "none",
            position: "relative",
            cursor: "pointer"
          }}>
            <span style={{ fontSize: "24px", color: "#be123c" }}>🛒</span>
            {cartItems.length > 0 && (
              <span style={{
                position: "absolute",
                top: "-5px",
                right: "-5px",
                backgroundColor: "#e11d48",
                color: "white",
                borderRadius: "50%",
                width: "20px",
                height: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px"
              }}>
                {cartItems.length}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" style={{
        backgroundColor: "#ffe4e6",
        padding: "180px 20px 100px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "linear-gradient(45deg, rgba(255,228,230,0.8) 0%, rgba(255,228,230,0.4) 100%)",
          zIndex: 0
        }}></div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <h1 style={{ 
            fontSize: "64px", 
            fontWeight: "800", 
            color: "#be123c", 
            marginBottom: "16px",
            textShadow: "2px 2px 4px rgba(0,0,0,0.1)",
            animation: "fadeIn 1s ease"
          }}>
            Traditional Elegance Redefined
          </h1>
          <p style={{ 
            fontSize: "24px", 
            color: "#e11d48", 
            marginBottom: "32px",
            maxWidth: "800px",
            marginLeft: "auto",
            marginRight: "auto",
            animation: "fadeIn 1.5s ease"
          }}>
            Discover India's finest ethnic wear collections handcrafted with love and tradition
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
            <button style={{
              backgroundColor: "#e11d48",
              color: "#fff",
              padding: "16px 32px",
              fontSize: "18px",
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              animation: "slideUp 1s ease",
              ":hover": {
                transform: "translateY(-3px)",
                boxShadow: "0 6px 12px rgba(0,0,0,0.15)"
              }
            }}>
              Shop Collection
            </button>
            <button style={{
              backgroundColor: "transparent",
              color: "#e11d48",
              padding: "16px 32px",
              fontSize: "18px",
              border: "2px solid #e11d48",
              borderRadius: "12px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              animation: "slideUp 1.2s ease",
              ":hover": {
                backgroundColor: "rgba(225,29,72,0.1)"
              }
            }}>
              Explore More
            </button>
          </div>
        </div>
      </section>

      {/* Featured Brands */}
      <section style={{ 
        padding: "60px 16px", 
        textAlign: "center",
        background: "linear-gradient(to right, #fff1f2, #ffe4e6, #fff1f2)"
      }}>
        <h2 style={{ 
          fontSize: "36px", 
          fontWeight: "700", 
          color: "#be123c", 
          marginBottom: "40px",
          position: "relative",
          display: "inline-block"
        }}>
          Our Trusted Brands
          <span style={{
            position: "absolute",
            bottom: "-10px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "80px",
            height: "4px",
            backgroundColor: "#e11d48",
            borderRadius: "2px"
          }}></span>
        </h2>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "24px",
          maxWidth: "1200px",
          margin: "0 auto"
        }}>
          {['FabIndia', 'Biba', 'Manyavar', 'Global Desi', 'W', 'Tantra', 'Aurelia', 'Raymond'].map((brand, index) => (
            <div key={index} style={{
              padding: "20px 30px",
              borderRadius: "12px",
              backgroundColor: "#fff",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
              transition: "all 0.3s ease",
              ":hover": {
                transform: "translateY(-5px)",
                boxShadow: "0 8px 16px rgba(0,0,0,0.1)"
              }
            }}>
              <div style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                backgroundColor: "#ffe4e6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 12px",
                color: "#e11d48",
                fontSize: "24px",
                fontWeight: "bold"
              }}>
                {brand.charAt(0)}
              </div>
              <p style={{
                fontSize: "18px",
                fontWeight: "600",
                color: "#9f1239"
              }}>
                {brand}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" style={{ 
        padding: "60px 16px", 
        backgroundColor: "#fff",
        textAlign: "center"
      }}>
        <h2 style={{ 
          fontSize: "36px", 
          fontWeight: "700", 
          color: "#be123c", 
          marginBottom: "40px",
          position: "relative",
          display: "inline-block"
        }}>
          Shop By Category
          <span style={{
            position: "absolute",
            bottom: "-10px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "80px",
            height: "4px",
            backgroundColor: "#e11d48",
            borderRadius: "2px"
          }}></span>
        </h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "24px",
          maxWidth: "1200px",
          margin: "0 auto"
        }}>
          {categories.map((category, index) => (
            <div key={index} style={{
              backgroundColor: "#ffe4e6",
              borderRadius: "16px",
              padding: "24px",
              transition: "all 0.3s ease",
              cursor: "pointer",
              ":hover": {
                transform: "translateY(-5px)",
                boxShadow: "0 8px 16px rgba(0,0,0,0.1)"
              }
            }}>
              <div style={{
                fontSize: "36px",
                marginBottom: "12px"
              }}>
                {category.icon}
              </div>
              <h3 style={{
                fontSize: "20px",
                fontWeight: "600",
                color: "#9f1239",
                marginBottom: "8px"
              }}>
                {category.name}
              </h3>
              <p style={{
                fontSize: "14px",
                color: "#be123c"
              }}>
                {category.count} items
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section id="products" style={{
        padding: "80px 16px",
        background: "linear-gradient(to bottom right, #fff1f2, #ffe4e6)"
      }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "40px",
            flexWrap: "wrap",
            gap: "20px"
          }}>
            <h2 style={{ 
              fontSize: "36px", 
              fontWeight: "700", 
              color: "#be123c",
              position: "relative"
            }}>
              Featured Products
              <span style={{
                position: "absolute",
                bottom: "-10px",
                left: "0",
                width: "80px",
                height: "4px",
                backgroundColor: "#e11d48",
                borderRadius: "2px"
              }}></span>
            </h2>
            <div style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap"
            }}>
              <button 
                onClick={() => setActiveCategory("All")}
                style={{
                  padding: "8px 16px",
                  borderRadius: "20px",
                  backgroundColor: activeCategory === "All" ? "#e11d48" : "#ffe4e6",
                  color: activeCategory === "All" ? "white" : "#9f1239",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease"
                }}
              >
                All
              </button>
              {['Kurta', 'Saree', 'Sherwani', 'Lehenga', 'Anarkali', 'Dhoti'].map((category) => (
                <button 
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "20px",
                    backgroundColor: activeCategory === category ? "#e11d48" : "#ffe4e6",
                    color: activeCategory === category ? "white" : "#9f1239",
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.3s ease"
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "32px"
          }}>
            {filteredProducts.map((product) => (
              <div key={product.id} style={{
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                borderRadius: "16px",
                overflow: "hidden",
                backgroundColor: "#fff",
                transition: "all 0.3s ease",
                position: "relative",
                ":hover": {
                  transform: "translateY(-5px)",
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)"
                }
              }}>
                {product.isNew && (
                  <div style={{
                    position: "absolute",
                    top: "12px",
                    left: "12px",
                    backgroundColor: "#10B981",
                    color: "white",
                    padding: "4px 12px",
                    borderRadius: "12px",
                    fontSize: "12px",
                    fontWeight: "600",
                    zIndex: 2
                  }}>
                    New
                  </div>
                )}
                {product.isBestSeller && (
                  <div style={{
                    position: "absolute",
                    top: "12px",
                    right: "12px",
                    backgroundColor: "#F59E0B",
                    color: "white",
                    padding: "4px 12px",
                    borderRadius: "12px",
                    fontSize: "12px",
                    fontWeight: "600",
                    zIndex: 2
                  }}>
                    Bestseller
                  </div>
                )}
                <div style={{
                  position: "relative",
                  width: "100%",
                  height: "280px",
                  overflow: "hidden"
                }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{ 
                      width: "100%", 
                      height: "100%", 
                      objectFit: "cover",
                      transition: "transform 0.5s ease"
                    }}
                  />
                  <div style={{
                    position: "absolute",
                    bottom: "0",
                    left: "0",
                    right: "0",
                    padding: "12px",
                    background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
                    color: "white",
                    display: "flex",
                    justifyContent: "space-between"
                  }}>
                    <div style={{ display: "flex", alignItems: "center" }}>
                      {[...Array(5)].map((_, i) => (
                        <span key={i} style={{
                          color: i < Math.floor(product.rating) ? "#F59E0B" : "#D1D5DB",
                          fontSize: "16px"
                        }}>
                          ★
                        </span>
                      ))}
                      <span style={{ marginLeft: "4px", fontSize: "14px" }}>({product.rating})</span>
                    </div>
                    <div style={{
                      backgroundColor: "#E11D48",
                      color: "white",
                      padding: "4px 8px",
                      borderRadius: "4px",
                      fontSize: "14px",
                      fontWeight: "600"
                    }}>
                      {product.discount}
                    </div>
                  </div>
                </div>
                <div style={{ padding: "20px" }}>
                  <h3 style={{ 
                    fontSize: "18px", 
                    fontWeight: "600", 
                    color: "#9f1239",
                    marginBottom: "8px",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis"
                  }}>
                    {product.name}
                  </h3>
                  <p style={{ 
                    fontSize: "14px", 
                    color: "#be123c", 
                    marginBottom: "12px",
                    display: "flex",
                    alignItems: "center"
                  }}>
                    by {product.brand}
                  </p>
                  <div style={{ 
                    display: "flex", 
                    alignItems: "center",
                    marginBottom: "16px"
                  }}>
                    <p style={{ 
                      fontSize: "18px", 
                      fontWeight: "700", 
                      color: "#881337",
                      marginRight: "8px"
                    }}>
                      {product.price}
                    </p>
                    <p style={{ 
                      fontSize: "14px", 
                      color: "#9CA3AF", 
                      textDecoration: "line-through"
                    }}>
                      {product.originalPrice}
                    </p>
                  </div>
                  <div style={{ 
                    display: "flex", 
                    gap: "8px",
                    marginBottom: "16px"
                  }}>
                    {product.colors.map((color, i) => (
                      <div 
                        key={i}
                        style={{
                          width: "24px",
                          height: "24px",
                          borderRadius: "50%",
                          backgroundColor: color,
                          border: "2px solid #fff",
                          boxShadow: "0 0 0 1px #E5E7EB",
                          cursor: "pointer"
                        }}
                      />
                    ))}
                  </div>
                  <div style={{ 
                    display: "flex", 
                    gap: "8px",
                    marginBottom: "20px",
                    flexWrap: "wrap"
                  }}>
                    {product.sizes.map((size, i) => (
                      <div 
                        key={i}
                        style={{
                          padding: "4px 8px",
                          borderRadius: "4px",
                          backgroundColor: "#F3F4F6",
                          color: "#4B5563",
                          fontSize: "12px",
                          fontWeight: "500"
                        }}
                      >
                        {size}
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => addToCart(product)}
                    style={{
                      width: "100%",
                      backgroundColor: "#e11d48",
                      color: "#fff",
                      padding: "12px 0",
                      border: "none",
                      borderRadius: "8px",
                      cursor: "pointer",
                      fontSize: "16px",
                      fontWeight: "600",
                      transition: "all 0.3s ease",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      ":hover": {
                        backgroundColor: "#be123c"
                      }
                    }}
                  >
                    <span>🛒</span> Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" style={{
        padding: "80px 16px",
        backgroundColor: "#fff",
        textAlign: "center"
      }}>
        <h2 style={{ 
          fontSize: "36px", 
          fontWeight: "700", 
          color: "#be123c", 
          marginBottom: "40px",
          position: "relative",
          display: "inline-block"
        }}>
          What Our Customers Say
          <span style={{
            position: "absolute",
            bottom: "-10px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "80px",
            height: "4px",
            backgroundColor: "#e11d48",
            borderRadius: "2px"
          }}></span>
        </h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "32px",
          maxWidth: "1200px",
          margin: "0 auto"
        }}>
          {testimonials.map((testimonial, index) => (
            <div key={index} style={{
              backgroundColor: "#FFF",
              borderRadius: "16px",
              padding: "32px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
              transition: "all 0.3s ease",
              ":hover": {
                transform: "translateY(-5px)",
                boxShadow: "0 8px 16px rgba(0,0,0,0.1)"
              }
            }}>
              <div style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                overflow: "hidden",
                margin: "0 auto 16px",
                border: "3px solid #ffe4e6"
              }}>
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <h3 style={{
                fontSize: "20px",
                fontWeight: "600",
                color: "#9f1239",
                marginBottom: "8px"
              }}>
                {testimonial.name}
              </h3>
              <div style={{ 
                display: "flex", 
                justifyContent: "center",
                marginBottom: "16px"
              }}>
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{
                    color: i < testimonial.rating ? "#F59E0B" : "#D1D5DB",
                    fontSize: "20px"
                  }}>
                    ★
                  </span>
                ))}
              </div>
              <p style={{
                fontSize: "16px",
                color: "#6B7280",
                fontStyle: "italic",
                lineHeight: "1.6"
              }}>
                "{testimonial.comment}"
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section style={{
        padding: "80px 16px",
        background: "linear-gradient(135deg, #ffe4e6 0%, #fecdd3 100%)",
        textAlign: "center"
      }}>
        <div style={{ 
          maxWidth: "600px", 
          margin: "0 auto",
          padding: "40px",
          backgroundColor: "rgba(255,255,255,0.9)",
          borderRadius: "16px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.05)"
        }}>
          <h2 style={{ 
            fontSize: "32px", 
            fontWeight: "700", 
            color: "#be123c", 
            marginBottom: "16px"
          }}>
            Stay Updated
          </h2>
          <p style={{ 
            fontSize: "16px", 
            color: "#6B7280", 
            marginBottom: "32px",
            lineHeight: "1.6"
          }}>
            Subscribe to our newsletter for the latest collections, exclusive offers, and style tips.
          </p>
          <div style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap"
          }}>
            <input 
              type="email" 
              placeholder="Your email address" 
              style={{
                flex: "1",
                minWidth: "200px",
                padding: "14px 20px",
                borderRadius: "8px",
                border: "1px solid #F3F4F6",
                outline: "none",
                fontSize: "16px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
              }}
            />
            <button style={{
              backgroundColor: "#e11d48",
              color: "#fff",
              padding: "14px 32px",
              fontSize: "16px",
              fontWeight: "600",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              ":hover": {
                backgroundColor: "#be123c"
              }
            }}>
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        backgroundColor: "#be123c",
        color: "#fff",
        padding: "60px 16px 30px",
        textAlign: "center"
      }}>
        <div style={{ 
          maxWidth: "1200px", 
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "40px",
          textAlign: "left",
          marginBottom: "40px"
        }}>
          <div>
            <h3 style={{ 
              fontSize: "20px", 
              fontWeight: "700", 
              marginBottom: "20px",
              color: "#FFF"
            }}>
              EthniCouture
            </h3>
            <p style={{ 
              fontSize: "14px", 
              lineHeight: "1.6",
              color: "#FECDD3"
            }}>
              Bringing you the finest ethnic wear from across India, curated with tradition and modern elegance.
            </p>
          </div>
          <div>
            <h3 style={{ 
              fontSize: "18px", 
              fontWeight: "600", 
              marginBottom: "20px",
              color: "#FFF"
            }}>
              Quick Links
            </h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {['Home', 'Products', 'Categories', 'About Us', 'Contact'].map((item, index) => (
                <li key={index} style={{ marginBottom: "12px" }}>
                  <a href="#" style={{ 
                    color: "#FECDD3", 
                    textDecoration: "none",
                    fontSize: "14px",
                    transition: "all 0.3s ease",
                    ":hover": {
                      color: "#FFF",
                      paddingLeft: "8px"
                    }
                  }}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 style={{ 
              fontSize: "18px", 
              fontWeight: "600", 
              marginBottom: "20px",
              color: "#FFF"
            }}>
              Customer Service
            </h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {['FAQs', 'Shipping Policy', 'Return Policy', 'Size Guide', 'Track Order'].map((item, index) => (
                <li key={index} style={{ marginBottom: "12px" }}>
                  <a href="#" style={{ 
                    color: "#FECDD3", 
                    textDecoration: "none",
                    fontSize: "14px",
                    transition: "all 0.3s ease",
                    ":hover": {
                      color: "#FFF",
                      paddingLeft: "8px"
                    }
                  }}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 style={{ 
              fontSize: "18px", 
              fontWeight: "600", 
              marginBottom: "20px",
              color: "#FFF"
            }}>
              Contact Us
            </h3>
            <address style={{ 
              fontSize: "14px", 
              lineHeight: "1.6",
              color: "#FECDD3",
              fontStyle: "normal"
            }}>
              <p>123 Fashion Street, Mumbai</p>
              <p>Maharashtra, India - 400001</p>
              <p>Email: info@ethnicouture.com</p>
              <p>Phone: +91 98765 43210</p>
            </address>
            <div style={{ 
              display: "flex", 
              gap: "16px",
              marginTop: "20px"
            }}>
              {['facebook', 'instagram', 'twitter', 'pinterest'].map((social, index) => (
                <a 
                  key={index} 
                  href="#" 
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#FFF",
                    textDecoration: "none",
                    transition: "all 0.3s ease",
                    ":hover": {
                      backgroundColor: "rgba(255,255,255,0.2)",
                      transform: "translateY(-3px)"
                    }
                  }}
                >
                  {social === 'facebook' && '📘'}
                  {social === 'instagram' && '📷'}
                  {social === 'twitter' && '🐦'}
                  {social === 'pinterest' && '📌'}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div style={{ 
          borderTop: "1px solid rgba(255,255,255,0.1)",
          paddingTop: "30px",
          fontSize: "14px",
          color: "#FECDD3"
        }}>
          <p>© 2025 EthniCouture. All Rights Reserved.</p>
          <div style={{ 
            display: "flex", 
            justifyContent: "center",
            gap: "20px",
            marginTop: "16px"
          }}>
            <a href="#" style={{ color: "#FECDD3", textDecoration: "none" }}>Privacy Policy</a>
            <a href="#" style={{ color: "#FECDD3", textDecoration: "none" }}>Terms of Service</a>
            <a href="#" style={{ color: "#FECDD3", textDecoration: "none" }}>Sitemap</a>
          </div>
        </div>
      </footer>

      {/* Global Styles */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}