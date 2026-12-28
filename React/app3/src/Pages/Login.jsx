
import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')

  const navigate=useNavigate()

  let RealEmail='ayush@gmail.com'
  let RealPass='1234'




  const handleSubmit = (e) => {
    e.preventDefault();
    if(email==RealEmail && password==RealPass){
        localStorage.setItem('email',email)
        alert('login Successfull')
        navigate('/')
    }else{
        alert('wrong user')

    }
    
    
    
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <div className="login-header">
          <h1>Welcome Back!</h1>
          <p>Please login to your account</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
                onChange={(e)=>setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Password</label>

            <div className="password-box">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                required
                onChange={(e)=>setPassword(e.target.value)}
              />

              <span
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </span>
            </div>
          </div>

          <div className="login-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <a href="/forgot-password">
              Forgot Password?
            </a>
          </div>

          <button type="submit" className="login-submit">
            Login
          </button>

        </form>

        <div className="signup-link">
          Don't have an account?
          <a href="/register"> Sign Up</a>
        </div>

      </div>
    </div>
  );
}

export default Login;
