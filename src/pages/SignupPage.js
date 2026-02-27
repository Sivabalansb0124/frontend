import React, { useState } from "react";
import { signup } from "../api/userApi";

export default function SignupPage() {
    const [form, setForm] = useState({ name: "", email: "", password: "" });

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await signup(form);
            alert("Signup successful! Please login.");
        } catch (err) {
            alert("Signup failed. Try again.");
        }
    };

    return (
        <div className="page">
            <h2>Signup</h2>
            <form onSubmit={handleSubmit} className="form">
                <input name="name" placeholder="Name" onChange={handleChange} />
                <input name="email" placeholder="Email" onChange={handleChange} />
                <input name="password" type="password" placeholder="Password" onChange={handleChange} />
                <button type="submit">Signup</button>
            </form>
        </div>
    );
}
