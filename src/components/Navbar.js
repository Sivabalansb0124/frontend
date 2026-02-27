import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("authenticated");
        navigate("/");
        window.location.reload();
    };

    return (
        <nav className="navbar">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/orders">Orders</Link>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
        </nav>
    );
}
