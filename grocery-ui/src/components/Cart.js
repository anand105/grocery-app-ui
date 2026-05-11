import { useEffect, useState } from "react";
import {
  getCart,
  getProducts,
  placeOrder,
  updateCartItem,
  deleteCartItem,
  clearCartByUser
} from "../services/api";
import { getUserFromToken } from "../utils/jwt";

function Cart({ token, setCartCount, setPage, setOrderId, closeCart }) {

  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const userId = getUserFromToken(token);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const cartData = await getCart(userId, token);
    const productData = await getProducts(); // ✅ no token needed

    setCart(cartData);
    setProducts(productData);
    setCartCount(cartData.length);
  };

  const getProduct = (id) =>
    products.find(p => p.id === id);

  const getTotal = () => {
    return cart.reduce((total, item) => {
      const p = getProduct(item.productId);
      return total + (p?.price || 0) * item.quantity;
    }, 0);
  };

  // ✅ update quantity
  const updateQty = async (item, change) => {
    const newQty = Math.max(1, item.quantity + change);
    await updateCartItem(item.id, newQty, token);
    fetchData();
  };

  // ✅ remove single item
  const removeItem = async (id) => {
    await deleteCartItem(id, token);
    fetchData();
  };

  // ✅ CLEAR CART BUTTON (SEPARATE FEATURE)
  const handleClearCart = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to clear the cart?"
    );

    if (!confirmDelete) return;

    try {
      await clearCartByUser(userId, token);

      setCart([]);
      setCartCount(0);

    } catch (err) {
      console.error(err);
      alert("Failed to clear cart");
    }
  };

  // ✅ FIXED CHECKOUT (NO CLEAR CART HERE)
  const handleCheckout = async (e) => {
    if (e) e.preventDefault();
    if (loading) return;

    try {
      setLoading(true);

      const order = await placeOrder(userId, token);

      if (!order || !order.id) {
        alert("Checkout failed");
        return;
      }

      const totalAmount = getTotal();

      // ✅ CLOSE CART
      if (closeCart) closeCart();

      // ✅ NAVIGATE TO PAYMENT
      setTimeout(() => {
        setOrderId(order.id);

        setPage({
          name: "payment",
          cartItems: cart,
          total: totalAmount
        });
      }, 0);

    } catch (err) {
      console.error(err);
      alert("Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>🛒 Cart</h2>

      {cart.map(item => {
        const p = getProduct(item.productId);

        return (
          <div key={item.id} style={{ marginBottom: "15px" }}>
            <h4>{p?.name}</h4>
            <p>₹{p?.price}</p>

            <div>
              <button type="button" onClick={() => updateQty(item, -1)}>-</button>
              <span>{item.quantity}</span>
              <button type="button" onClick={() => updateQty(item, 1)}>+</button>
            </div>

            <p>Total: ₹{(p?.price || 0) * item.quantity}</p>

            <button
              type="button"
              style={{ background: "red", color: "white" }}
              onClick={() => removeItem(item.id)}
            >
              Remove
            </button>
          </div>
        );
      })}

      {cart.length > 0 && (
        <>
          <h3>Total: ₹{getTotal()}</h3>

          {/* 🔥 CLEAR CART BUTTON */}
          <button
            type="button"
            onClick={handleClearCart}
            style={{
              width: "100%",
              padding: "10px",
              background: "red",
              color: "white",
              border: "none",
              borderRadius: "5px",
              marginBottom: "10px"
            }}
          >
            Clear Cart
          </button>

          {/* 🔥 CHECKOUT */}
          <button
            type="button"
            onClick={handleCheckout}
            disabled={loading}
            style={{
              width: "100%",
              padding: "10px",
              background: loading ? "gray" : "#0c831f",
              color: "white",
              border: "none",
              borderRadius: "5px"
            }}
          >
            {loading ? "Processing..." : "Checkout"}
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;