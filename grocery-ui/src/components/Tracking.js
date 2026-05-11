import { useEffect, useState } from "react";

function Tracking({ token, orderId, setPage }) {

  const [status, setStatus] = useState("CREATED");
  const [address, setAddress] = useState(null);

  useEffect(() => {
    fetchTracking();
    fetchAddress();
  }, []);

  // 🔥 FETCH TRACKING STATUS
  const fetchTracking = async () => {
    try {
      const res = await fetch(
        `http://localhost:8080/tracking/${orderId}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      const data = await res.json();
      setStatus(data.status);

    } catch (err) {
      console.error(err);
    }
  };

  // 🔥 FETCH ADDRESS
  const fetchAddress = async () => {
    try {
      const res = await fetch(
        `http://localhost:8080/address/${orderId}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      const data = await res.json();
      setAddress(data);

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={styles.container}>

      <h2>📦 Order Tracking</h2>

      {/* ORDER ID */}
      <p><b>Order ID:</b> {orderId}</p>

      {/* 🔥 ADDRESS BLOCK */}
      {address && (
        <div style={styles.addressBox}>
          <h3>📍 Delivery Address</h3>

          <p><b>{address.name}</b></p>
          <p>{address.street}</p>
          <p>{address.city} - {address.pincode}</p>
          <p>📞 {address.phone}</p>
        </div>
      )}

      {/* STATUS */}
      <h3>Status: {status}</h3>

      {/* STEPS */}
      <div style={styles.steps}>
        <div className={status === "CREATED" ? "active" : ""}>Order Placed</div>
        <div className={status === "SHIPPED" ? "active" : ""}>Shipped</div>
        <div className={status === "OUT_FOR_DELIVERY" ? "active" : ""}>Out for Delivery</div>
        <div className={status === "DELIVERED" ? "active" : ""}>Delivered</div>
      </div>

      <button onClick={() => setPage({ name: "products" })}>
        Back to Home
      </button>

    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px"
  },
  addressBox: {
    border: "1px solid #ddd",
    padding: "15px",
    margin: "20px auto",
    width: "300px",
    borderRadius: "10px",
    background: "#f9f9f9"
  },
  steps: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    margin: "20px 0"
  }
};

export default Tracking;