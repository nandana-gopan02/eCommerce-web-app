import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import './Login.css'

const Login = () => {
  const [users, setUsers] = useState([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/db.json")
      .then((res) => res.json())
       .then((data) => setUsers(data.users))  
      .catch((err) => console.error("Error loading users:", err));
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    const user = users.find(
      (u) => u.email === email && u.password === password
    );
    if (user) {

      localStorage.setItem("loggedInUser",JSON.stringify(user))
      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/user");
      }
    } else {
      alert("Invalid email or password");
    }
  };

  return(
     <div className="login">
      <h2>Login</h2>
      <div className="login-form">
        <form onSubmit={handleLogin}>
          
          <label htmlFor="email"><b>Email:</b></label>
          <input
            type="email"
            id="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="email"
          />
          <br />

          <label htmlFor="password"><b>Password:</b></label>
          <input
            type="password"
            id="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="email"
          />
          <br />

          <button type="submit" className="button">SIGN IN</button>
        </form>
      </div>

      <div className="login-footer">
        <p>Forget <span>Username/Password</span>?</p>
        <p>Don't have an account? <a href="signup.html" id="signup">Sign Up</a></p>
      </div>
    </div>
  );
};

export default Login;
