import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/myapp/register/",
        {
          name: name,
          email: email,
          password: password,
        }
      );

      alert(res.data.message || "Registered Successfully ✔");
      navigate("/login");

    } catch (err) {
      console.log(err.response?.data);
      alert("Registration Failed ❌ Check console for error");
    }
  };

  return (
    <div className="form-container">
      <div className="form-box">

        <h2>Register</h2>

        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input"
        />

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

        <button className="btn-submit" onClick={handleRegister}>
          Register
        </button>

      </div>
    </div>
  );
}