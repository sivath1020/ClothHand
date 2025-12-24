import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Payment.css";

export default function Payment() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    amount: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePayment = (e) => {
    e.preventDefault();

    const { name, cardNumber, expiry, cvv, amount } = form;

    if (!name || !cardNumber || !expiry || !cvv || !amount) {
      alert("Please fill all details");
      return;
    }

    if (cardNumber.length < 16) {
      alert("Invalid Card Number");
      return;
    }

    if (cvv.length !== 3) {
      alert("Invalid CVV");
      return;
    }

    setLoading(true);

    // MOCK PAYMENT
    setTimeout(() => {
      setLoading(false);

      // 👉 redirect to success page
      navigate("/order-success", {
        state: { amount }
      });
    }, 1500);
  };

  return (
    <div className="pay-wrapper">
      <form className="pay-form" onSubmit={handlePayment}>
        <h2 className="pay-title">Secure Payment</h2>
<br />
        <label>Cardholder Name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
        />

        <label>Card Number</label>
        <input
          type="text"
          name="cardNumber"
          value={form.cardNumber}
          onChange={handleChange}
          maxLength="16"
        />

        <div className="pay-row">
          <div className="pay-field">
            <label>Expiry</label>
            <input
              type="text"
              name="expiry"
              value={form.expiry}
              onChange={handleChange}
            />
          </div>

          <div className="pay-field">
            <label>CVV</label>
            <input
              type="password"
              name="cvv"
              value={form.cvv}
              onChange={handleChange}
              maxLength="3"
            />
          </div>
        </div>

        <label>Amount</label>
        <input
          type="number"
          name="amount"
          value={form.amount}
          onChange={handleChange}
        />

        <button className="pay-btn" type="submit" disabled={loading}>
          {loading ? "Processing..." : "Pay Now"}
        </button>
      </form>
    </div>
  );
}
