import { useState, useEffect } from "react";

function Delivery({ orderId, setPage, token }) {

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    street: "",
    city: "",
    pincode: ""
  });

  // 🔥 PREFILL PINCODE FROM LOCAL STORAGE
  useEffect(() => {
    const savedAddress = localStorage.getItem("address");

    if (savedAddress) {
      const parts = savedAddress.split(",");

      setAddress(prev => ({
        ...prev,
        pincode: parts[0]?.trim() || "",
        city: parts[1]?.trim() || ""
      }));
    }
  }, []);

  // handle input change
  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value
    });
  };

  // 🔥 SAVE ADDRESS + MOVE TO TRACKING
  const handleSubmit = async () => {
  try {

    const userId = JSON.parse(atob(token.split(".")[1])).sub;

    const res = await fetch("http://localhost:8080/address", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        ...address,
        orderId,
        userId   // 🔥 ADD THIS
      })
    });

    if (!res.ok) throw new Error();

    alert("Address saved");

    setPage({ name: "tracking" });

  } catch (err) {
      console.error(err);
      alert("Failed to save address");
    }
};
  return (
    <div style={styles.container}>

      <h2>📍 Delivery Address</h2>
      <p>Order ID: {orderId}</p>

      <div style={styles.form}>

        <input
          name="name"
          placeholder="Full Name"
          value={address.name}
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={address.phone}
          onChange={handleChange}
        />

        <input
          name="street"
          placeholder="House / Street / Area"
          value={address.street}
          onChange={handleChange}
        />

        <input
          name="city"
          placeholder="City"
          value={address.city}
          onChange={handleChange}
        />

        <input
          name="pincode"
          placeholder="Pincode"
          value={address.pincode}
          onChange={handleChange}
        />

        <button onClick={handleSubmit}>
          Save & Continue
        </button>

      </div>

    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    width: "300px",
    margin: "auto"
  }
};

export default Delivery;