import React, { useState } from "react";
import { signup, login } from "../api/userApi";
import { useNavigate } from "react-router-dom";
import "../styles/HomePage.css";

export default function HomePage({ setAuthenticated }) {
    const navigate = useNavigate();

    const [signupForm, setSignupForm] = useState({ name: "", email: "", password: "" });
    const [loginForm, setLoginForm] = useState({ email: "", password: "" });

    const handleSignupChange = (e) =>
        setSignupForm({ ...signupForm, [e.target.name]: e.target.value });

    const handleLoginChange = (e) =>
        setLoginForm({ ...loginForm, [e.target.name]: e.target.value });

    const handleSignupSubmit = async (e) => {
        e.preventDefault();
        try {
            await signup(signupForm);
            alert("Signup successful! Please login.");
            setSignupForm({ name: "", email: "", password: "" });
        } catch (err) {
            alert("Signup failed. Try again.");
        }
    };

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await login(loginForm);
            if (res.status === 200) {
                localStorage.setItem("authenticated", "true");
                setAuthenticated(true);
                navigate("/products"); // redirect after login
            }
        } catch (err) {
            alert("Invalid credentials");
        }
    };

    return (
        <div className="homepage">
            <h1>Welcome to My E‑Commerce App</h1>
            <p>New users can sign up, existing users can log in below.</p>

            <div className="forms-container">
                <div className="form-card">
                    <h2>Signup</h2>
                    <form onSubmit={handleSignupSubmit} className="form">
                        <input name="name" placeholder="Name" onChange={handleSignupChange} />
                        <input name="email" placeholder="Email" onChange={handleSignupChange} />
                        <input name="password" type="password" placeholder="Password" onChange={handleSignupChange} />
                        <button type="submit">Signup</button>
                    </form>
                </div>

                <div className="form-card">
                    <h2>Login</h2>
                    <form onSubmit={handleLoginSubmit} className="form">
                        <input name="email" placeholder="Email" onChange={handleLoginChange} />
                        <input name="password" type="password" placeholder="Password" onChange={handleLoginChange} />
                        <button type="submit">Login</button>
                    </form>
                </div>
            </div>
        </div>
    );
}
