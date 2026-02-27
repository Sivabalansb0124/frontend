import { useState } from "react";
import { addProduct } from "../../api/productApi";

export default function ProductForm() {
    const [form, setForm] = useState({ productName: "", price: 0 });

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await addProduct(form);
        alert("Product added: " + JSON.stringify(res.data));
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="productName" placeholder="Product Name" onChange={handleChange} />
            <input name="price" type="number" placeholder="Price" onChange={handleChange} />
            <button type="submit">Add Product</button>
        </form>
    );
}
