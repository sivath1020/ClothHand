import { useState } from "react";
import "./Register.css";
import { Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name,
          dob: dob,      
          email: email,
          password: password,
        }),
      });

      const data = await response.text();
      setMessage(data);
setTimeout(() => {
      setMessage("");
    }, 4000);
    } catch (error) {
      setMessage("Server error");
    }
  };

  return (
    <div className="reg-page">
      <form className="reg-card" onSubmit={handleRegister}>
        <h2 className="reg-title">Create Account</h2>

        <input
          className="reg-input"
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          className="reg-input"
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          required
        />

        <input
          className="reg-input"
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          className="reg-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <br /><br />
<Link to="/Login" className="reg-btn" type="submit" >Register</Link>
        

        <p className="reg-msg">{message}</p>
      </form>
    </div>
  );
}
