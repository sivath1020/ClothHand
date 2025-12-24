import { useState } from "react";
import "./Login.css";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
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
      setMessage("Server error Catch You Back Later !!");
    }
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleLogin}>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
<br /><br />
        <Link to="/" className="login" id="lo" >Login</Link>
<br /><br /><br />
        <p>New User ?     <Link to="/Register" >Register</Link></p>

        <h5 className="message">{message}</h5>
      </form>
    </div>
  );
}
