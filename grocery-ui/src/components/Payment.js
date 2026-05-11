import { createRazorpayOrder, verifyPayment } from "../services/api";

function Payment({ token, orderId, setPage, cartItems, total }) {

  const handlePayment = async () => {
    try {

      if (!window.Razorpay) {
        alert("Razorpay SDK not loaded. Refresh page.");
        return;
      }

      // ✅ CALL BACKEND
      const order = await createRazorpayOrder(total, token);

      console.log("ORDER RESPONSE:", order);

      if (!order?.id || !order?.amount) {
        alert("Invalid order response");
        return;
      }

      const options = {
        key: "rzp_test_SkOSBZo2AvOsxb",
        amount: order.amount,
        currency: "INR",
        order_id: order.id,

        name: "RythuButta",
        description: "Order Payment",

        handler: async function (response) {
          try {
            console.log("SUCCESS:", response);

            await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            }, token);

            alert("Payment Successful!");
            setPage({ name: "delivery" });

          } catch (err) {
            console.error(err);
            alert("Verification failed");
          }
        },

        theme: {
          color: "#0c831f"
        }
      };

      const rzp = new window.Razorpay(options);

      rzp.on("payment.failed", function (response) {
        console.error("FAILED:", response.error);
        alert(response.error.description || "Payment Failed");
      });

      rzp.open();

    } catch (err) {
      console.error("PAYMENT ERROR:", err);
      alert("Payment failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>💳 Payment</h2>
      <p>Order ID: {orderId}</p>

      <div style={{ marginTop: "20px" }}>
        {cartItems.map((item, index) => (
          <div key={index} style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "10px"
          }}>
            <span>{item.productId}</span>
            <span>Qty: {item.quantity}</span>
          </div>
        ))}
      </div>

      <h3>Total Amount: ₹{total}</h3>

      <button onClick={handlePayment}>
        Pay ₹{total}
      </button>
    </div>
  );
}

export default Payment;