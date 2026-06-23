import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/myapp/login/",
        {
          email: email,
          password: password,
        }
      );

      alert(res.data.message || "Login Successful ✔");

      localStorage.setItem("email", email);

      navigate("/dashboard");

    } catch (err) {
      console.log(err.response?.data);
      alert("Invalid Email or Password ❌");
    }
  };

  return (
    <div className="form-container">
      <div className="form-box">

        <h2>Login</h2>

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input"
        />

        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input"
        />

        <button className="btn-submit" onClick={handleLogin}>
          Login
        </button>

      </div>
    </div>
  );
}