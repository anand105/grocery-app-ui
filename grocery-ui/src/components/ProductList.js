import { useEffect, useState } from "react";
import { getProducts, addToCart, getCart } from "../services/api";
import { getUserFromToken } from "../utils/jwt";

function ProductList({ token, setCartCount, openLogin, openPincode }) {

  const [products, setProducts] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [showVegetables, setShowVegetables] = useState(true);

  const userId = getUserFromToken(token);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  // ✅ Quantity starts from 0
  const updateQty = (id, change) => {
    const current = quantities[id] || 0;
    const newQty = Math.max(0, current + change);

    setQuantities({
      ...quantities,
      [id]: newQty
    });
  };

  // ✅ Add to cart
  const handleAddToCart = async (productId) => {

  if (!token) {
    openLogin();
    return;
  }

  const savedAddress = localStorage.getItem("address");

if (!savedAddress) {
  openPincode();   // ✅ now works properly
  return;
}

  const qty = quantities[productId] || 0;

  if (qty === 0) {
    alert("Please select quantity");
    return;
  }

  await addToCart({
    userId,
    productId,
    quantity: qty
  }, token);

  const cartData = await getCart(userId, token);
  setCartCount(cartData.length);
};

  return (
    <div style={styles.container}>

      {/* LEFT SIDEBAR */}
      <div style={styles.sidebar}>
        <h3>Categories</h3>

        <p
          style={styles.category}
          onClick={() => setShowVegetables(!showVegetables)}
        >
          🥬 Vegetables
        </p>
      </div>

      {/* PRODUCTS */}
      <div style={styles.productsWrapper}>

        {showVegetables && (
          <div style={styles.grid}>
            {products.map((p) => (
              <div key={p.id} style={styles.card}>

                <img
                  src="https://via.placeholder.com/100"
                  alt="product"
                  style={styles.image}
                />

                <h4>{p.name}</h4>
                <p>₹{p.price}</p>

                {/* Quantity */}
                <div style={styles.qty}>
                  <button onClick={() => updateQty(p.id, -1)}>-</button>
                  <span>{quantities[p.id] || 0}</span>
                  <button onClick={() => updateQty(p.id, 1)}>+</button>
                </div>

                <button
                  style={styles.addBtn}
                  onClick={() => handleAddToCart(p.id)}
                >
                  Add
                </button>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

/* 🎨 STYLES */
const styles = {
  container: {
    display: "flex"
  },
  sidebar: {
    width: "200px",
    background: "white",
    padding: "15px",
    borderRight: "1px solid #ddd",
    height: "100vh"
  },
  category: {
    cursor: "pointer",
    color: "#0c831f",
    fontWeight: "bold"
  },
  productsWrapper: {
    flex: 1
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "20px",
    padding: "20px"
  },
  card: {
    background: "white",
    borderRadius: "12px",
    padding: "15px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },
  image: {
    width: "100px",
    height: "100px",
    objectFit: "contain"
  },
  qty: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    margin: "10px 0"
  },
  addBtn: {
    background: "#0c831f",
    color: "white",
    border: "none",
    padding: "8px",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default ProductList;