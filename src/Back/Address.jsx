import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Address.css";

export default function AddressForm() {
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    house: "",
    street: "",
    city: "",
    state: "",
    pincode: ""
  });

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { fullName, phone, house, street, city, state, pincode } = address;

    // ❌ only warning needed
    if (!fullName || !phone || !house || !street || !city || !state || !pincode) {
      alert("⚠️ Please fill all address details");
      return;
    }

    // ✅ direct payment page
    navigate("/Payment");
  };

  return (
    <div className="addr-wrapper">
      <form className="addr-card" onSubmit={handleSubmit}>
        <h2>Delivery Address</h2>

        <input type="text" name="fullName" placeholder="Full Name"
          value={address.fullName} onChange={handleChange} />

        <input type="text" name="phone" placeholder="Phone Number"
          value={address.phone} onChange={handleChange} />

        <input type="text" name="house" placeholder="House / Flat No"
          value={address.house} onChange={handleChange} />

        <input type="text" name="street" placeholder="Street / Area"
          value={address.street} onChange={handleChange} />

        <div className="addr-row">
          <input type="text" name="city" placeholder="City"
            value={address.city} onChange={handleChange} />

          <input type="text" name="state" placeholder="State"
            value={address.state} onChange={handleChange} />
        </div>

        <input type="text" name="pincode" placeholder="Pincode"
          value={address.pincode} onChange={handleChange} />

        <br /><br />

        <button type="submit" className="submit">
          Continue to Payment
        </button>
      </form>
    </div>
  );
}
