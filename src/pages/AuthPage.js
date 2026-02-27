import React, { useState } from "react";
import { signup, login } from "../api/userApi";
import { useNavigate } from "react-router-dom";
import "../styles/AuthPage.css";

export default function AuthPage({ setAuthenticated }) {
    const [isLogin, setIsLogin] = useState(true);
    const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
    const navigate = useNavigate();

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isLogin) {
                const res = await login({ email: form.email, password: form.password });
                if (res.status === 200) {
                    localStorage.setItem("authenticated", "true");
                    setAuthenticated(true);
                    navigate("/products");
                }
            } else {
                if (form.password !== form.confirmPassword) {
                    alert("Passwords do not match");
                    return;
                }
                await signup({ name: form.name, email: form.email, password: form.password });
                alert("Signup successful! Please login.");
                setIsLogin(true);
            }
        } catch (err) {
            alert("Authentication failed. Try again.");
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="logo">🛍️ MyShop</div>
                <h2>{isLogin ? "Login" : "Signup"}</h2>
                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <input
                            type="text"
                            name="name"
                            placeholder="Username"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                    )}
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />
                    {!isLogin && (
                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm Password"
                            value={form.confirmPassword}
                            onChange={handleChange}
                            required
                        />
                    )}
                    <button type="submit" className="cta-btn">
                        {isLogin ? "Login" : "Signup"}
                    </button>
                </form>
                {isLogin && <a href="#" className="forgot-link">Forgot Password?</a>}
                <p className="toggle-text">
                    {isLogin ? "New user?" : "Already have an account?"}{" "}
                    <span className="toggle-link" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Signup here" : "Login here"}
          </span>
                </p>
            </div>
        </div>
    );
}
