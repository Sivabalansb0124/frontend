import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import AuthPage from "./pages/AuthPage";
import ProductsPage from "./pages/ProductsPage";
import OrdersPage from "./pages/OrdersPage";

function App() {
    const [authenticated, setAuthenticated] = useState(false);

    useEffect(() => {
        const auth = localStorage.getItem("authenticated");
        setAuthenticated(auth === "true");
    }, []);

    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={<AuthPage setAuthenticated={setAuthenticated} />} />
                <Route
                    path="/products"
                    element={authenticated ? <ProductsPage /> : <Navigate to="/" />}
                />
                <Route
                    path="/orders"
                    element={authenticated ? <OrdersPage /> : <Navigate to="/" />}
                />
            </Routes>
        </Router>
    );
}

export default App;
