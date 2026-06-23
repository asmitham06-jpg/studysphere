import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/myapp/login/",
        {
          email,
          password,
        }
      );

      localStorage.setItem("username", res.data.name);

      alert(res.data.message);

      nav("/dashboard");
      
    } catch (err) {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="form-container">
      <div className="form-box">
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn-submit" onClick={loginUser}>
          Login
        </button>
      </div>
    </div>
  );
}