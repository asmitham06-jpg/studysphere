import { useState } from "react";

function Register(){

const [name,setName]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const handleSubmit=(e)=>{

e.preventDefault();

console.log({

name,
email,
password

});

alert("Registration Successful");

}

return(

<div className="register-container">

<form className="form-box" onSubmit={handleSubmit}>

<h1>Create Account</h1>

<input
type="text"
placeholder="Full Name"
value={name}
onChange={(e)=>setName(e.target.value)}
required
/>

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

Register

</button>

</form>

</div>

)

}

export default Register;