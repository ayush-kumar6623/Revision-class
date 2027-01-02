
import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [email, setEmail] = useState('')
    const [pass, setPass] = useState('')
    const navigate = useNavigate()

    let realEmail = 'ayush@gmail.com'
    let realPass = '1234'

    const handleSubmit = (e) => {
        e.preventDefault()
        if (email == realEmail && pass == realPass) {
            localStorage.setItem('email', email)
            alert('User Login Successfull')
            navigate('/about')

        } else {
            alert('user not found')
        }

    }
    return (
        <div className="login-container">
            <div className="login-card">

                <h1>Welcome Back!</h1>
                <p className="subtitle">Please login to your account</p>

                <form onSubmit={handleSubmit} >
                    <div className="input-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            onChange={(e) => setPass(e.target.value)}
                        />
                    </div>

                    <div className="login-options">
                        <label>
                            <input type="checkbox" />
                            Remember me
                        </label>

                        <a href="#">Forgot Password?</a>
                    </div>

                    <button type="submit" className="login-submit">
                        Login
                    </button>
                </form>

                <div className="signup-text">
                    Don't have an account?
                    <a href="#"> Sign Up</a>
                </div>

            </div>
        </div>
    );
};

export default Login;
