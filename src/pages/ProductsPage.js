import React, { useState, useEffect } from "react";
import { getProducts, addProduct, updateProduct, deleteProduct } from "../api/productApi";

export default function ProductsPage() {
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState({ productName: "", price: "", sellerId: "" });

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        const res = await getProducts();
        setProducts(res.data);
    };

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        await addProduct(form);
        fetchProducts();
        setForm({ productName: "", price: "", sellerId: "" });
    };

    const handleDelete = async (id) => {
        await deleteProduct(id);
        fetchProducts();
    };

    return (
        <div className="page">
            <h2>Products</h2>
            <form onSubmit={handleSubmit} className="form">
                <input name="productName" placeholder="Product Name" value={form.productName} onChange={handleChange} />
                <input name="price" placeholder="Price" value={form.price} onChange={handleChange} />
                <input name="sellerId" placeholder="Seller ID" value={form.sellerId} onChange={handleChange} />
                <button type="submit">Add Product</button>
            </form>

            <ul className="list">
                {products.map((p) => (
                    <li key={p.id}>
                        {p.productName} - ₹{p.price} (Seller: {p.sellerId})
                        <button onClick={() => handleDelete(p.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
