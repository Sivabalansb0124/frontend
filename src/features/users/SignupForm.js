import { useState } from "react";
import { signup } from "../../api/userApi";
import "../../styles/Form.css";

export default function SignupForm() {
    const [form, setForm] = useState({ name: "", email: "", password: "", role: "customer" });

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await signup(form);
        alert("Signed up: " + JSON.stringify(res.data));
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="name" placeholder="Name" onChange={handleChange} />
            <input name="email" placeholder="Email" onChange={handleChange} />
            <input name="password" type="password" placeholder="Password" onChange={handleChange} />
            <select name="role" onChange={handleChange}>
                <option value="customer">Customer</option>
                <option value="seller">Seller</option>
                <option value="admin">Admin</option>
            </select>
            <button type="submit">Signup</button>
        </form>
    );
}
