import React, { useState } from "react";
import { login } from "../api/userApi";

export default function LoginPage({ setAuthenticated }) {
    const [form, setForm] = useState({ email: "", password: "" });

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await login(form);
            if (res.status === 200) {
                localStorage.setItem("authenticated", "true");
                setAuthenticated(true);
                alert("Login successful!");
            }
        } catch (err) {
            alert("Invalid credentials");
        }
    };

    return (
        <div className="page">
            <h2>Login</h2>
            <form onSubmit={handleSubmit} className="form">
                <input name="email" placeholder="Email" onChange={handleChange} />
                <input name="password" type="password" placeholder="Password" onChange={handleChange} />
                <button type="submit">Login</button>
            </form>
        </div>
    );
}
