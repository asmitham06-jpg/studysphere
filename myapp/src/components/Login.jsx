import { useState } from "react";

function Login() {

  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const handleSubmit=(e)=>{
    e.preventDefault();

    console.log({
      email,
      password
    });

    alert("Login Successful");
  }

  return(

    <div className="login-container">

      <form className="form-box" onSubmit={handleSubmit}>

        <h1>Login</h1>

        <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        required
        />

        <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        required
        />

        <button type="submit">
          Login
        </button>

      </form>

    </div>

  )

}

export default Login;