import React from "react";
import "../index.css";

function Login() {
  return (
    <div className="login-container">
      <h2>Login</h2>

      <input type="text" placeholder="Enter Name" />
      <input type="email" placeholder="Enter Email" />
      <input type="password" placeholder="Enter Password" />

      <button>Submit</button>
    </div>
  );
}

export default Login;
