import "./App.css";
import { useState, useEffect } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Payment from "./components/Payment";
import Delivery from "./components/Delivery";
import Tracking from "./components/Tracking";
import PincodePopup from "./components/PincodePopup";
import { getCart } from "./services/api";
import { getUserFromToken } from "./utils/jwt";

function App() {

  const [token, setToken] = useState(localStorage.getItem("token"));
  const [showCart, setShowCart] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const [page, setPage] = useState({ name: "products" });
  const [orderId, setOrderId] = useState(null);

  // 🔥 FIXED LOGIN CONTROL
  const [showLogin, setShowLogin] = useState(false);
  const [authPage, setAuthPage] = useState("login");

  const [showPincodePopup, setShowPincodePopup] = useState(false);

  const [address, setAddress] = useState(localStorage.getItem("address"));

  // username
  const getUserName = () => {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.sub || payload.email || "User";
    } catch {
      return "User";
    }
  };

  useEffect(() => {
    if (token) fetchCartCount();
  }, [token]);

  const fetchCartCount = async () => {
    try {
      const userId = getUserFromToken(token);
      const cartData = await getCart(userId, token);
      setCartCount(cartData.length);
    } catch (err) {
      console.error(err);
    }
  };

  // 🔥 FIX: ADDRESS CLICK HANDLER
  const handleAddressClick = () => {
    if (!token) {
      setShowLogin(true);   // 👉 ask login first
      return;
    }

    setShowPincodePopup(true);
  };

  return (
    <div>

      {/* NAVBAR */}
      <div className="blinkit-navbar">

        <h2 className="logo">RythuButta</h2>

        {/* DELIVERY */}
        <div
          className="delivery-box"
          onClick={handleAddressClick}   // ✅ FIXED
        >
          <div className="delivery-title">Delivery in 18 minutes</div>

          <div className="delivery-address">
            {address
              ? `📍 ${address}`
              : "📍 Select delivery location"}
          </div>
        </div>

        {/* SEARCH */}
        <input className="search-bar" placeholder="Search 'chips'" />

        {/* USER SECTION */}
        <div className="user-section">

          {!token ? (
            <button onClick={() => setShowLogin(true)}>Login</button>
          ) : (
            <>
              <span>👤 {getUserName()}</span>

              <button
                className="logout-btn"
                onClick={() => {
                  localStorage.clear();
                  setToken(null);
                  setAddress(null);
                }}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>

      {/* PRODUCTS */}
      {page.name === "products" && (
        <ProductList
          token={token}
          setCartCount={setCartCount}
          openLogin={() => setShowLogin(true)}   // ✅ FIX
          openPincode={() => setShowPincodePopup(true)}
        />
      )}

      {/* PAYMENT */}
      {page.name === "payment" && (
        <Payment
          token={token}
          orderId={orderId}
          setPage={setPage}
          cartItems={page.cartItems}
          total={page.total}
        />
      )}

      {/* DELIVERY */}
      {page.name === "delivery" && (
        <Delivery orderId={orderId} setPage={setPage} token={token} />
      )}

      {/* TRACKING */}
      {page.name === "tracking" && (
        <Tracking token={token} orderId={orderId} setPage={setPage} />
      )}

      {/* CART */}
      {token && page.name === "products" && (
        <div className="cart-btn" onClick={() => setShowCart(true)}>
          🛒 {cartCount}
        </div>
      )}

      {showCart && (
        <div className="cart-panel open">
          <button onClick={() => setShowCart(false)}>❌</button>

          <Cart
            token={token}
            setCartCount={setCartCount}
            setPage={setPage}
            setOrderId={setOrderId}
            closeCart={() => setShowCart(false)}
          />
        </div>
      )}

      {/* 🔥 LOGIN MODAL */}
      {showLogin && (
        <div className="popup-overlay">
          <div className="popup">

            {authPage === "login" ? (
              <Login
                setToken={(t) => {
                  localStorage.setItem("token", t);
                  setToken(t);
                  setShowLogin(false);
                }}
                goToRegister={() => setAuthPage("register")}
              />
            ) : (
              <Register
                goToLogin={() => setAuthPage("login")}
              />
            )}

            <button onClick={() => setShowLogin(false)}>Close</button>
          </div>
        </div>
      )}

      {/* PINCODE POPUP */}
      {showPincodePopup && (
        <PincodePopup
          token={token}
          onSuccess={(addr) => {
            localStorage.setItem("address", addr);
            setAddress(addr);
            setShowPincodePopup(false);
          }}
          onClose={() => setShowPincodePopup(false)}
        />
      )}

    </div>
  );
}

export default App;