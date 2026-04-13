import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import axios from "axios";

function Checkout() {
  const { cart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [orderResult, setOrderResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    if (!cardNumber || !expiry || !cvv) {
      alert("Please fill in all card details");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/payment/checkout",
        {
          cartItems: cart,
          totalAmount: total,
          cardDetails: { number: cardNumber, expiry, cvv },
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOrderResult(res.data);
    } catch (err) {
      alert("❌ Payment failed: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  if (orderResult) {
    return (
      <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
        <h2>✅ Order Placed!</h2>
        <p>Order ID: <strong>{orderResult.orderId}</strong></p>
        <p>Total Paid: <strong>${orderResult.totalAmount.toFixed(2)}</strong></p>
        <p>Items: <strong>{orderResult.itemsPurchased}</strong></p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <h2>Checkout</h2>
      <h3>Total: ${total.toFixed(2)}</h3>

      <hr />
      <h4>Enter Card Details</h4>

      <input
        type="text"
        placeholder="Card Number (e.g. 4111111111111111)"
        value={cardNumber}
        onChange={(e) => setCardNumber(e.target.value)}
        style={{ display: "block", marginBottom: "10px", width: "100%", padding: "8px" }}
      />

      <input
        type="text"
        placeholder="Expiry (e.g. 12/26)"
        value={expiry}
        onChange={(e) => setExpiry(e.target.value)}
        style={{ display: "block", marginBottom: "10px", width: "100%", padding: "8px" }}
      />

      <input
        type="text"
        placeholder="CVV (e.g. 123)"
        value={cvv}
        onChange={(e) => setCvv(e.target.value)}
        style={{ display: "block", marginBottom: "10px", width: "100%", padding: "8px" }}
      />

      <button onClick={handlePayment} disabled={loading} style={{ padding: "10px 20px" }}>
        {loading ? "Processing..." : "Place Order"}
      </button>
    </div>
  );
}

export default Checkout;