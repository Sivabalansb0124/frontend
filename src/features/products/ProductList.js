import { useEffect, useState } from "react";
import { getProducts } from "../../api/productApi";
import "../../styles/List.css";

export default function ProductList() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        getProducts().then(res => setProducts(res.data));
    }, []);

    return (
        <ul>
            {products.map(p => (
                <li key={p.id}>
                    {p.productName} - ${p.price}
                </li>
            ))}
        </ul>
    );
}
