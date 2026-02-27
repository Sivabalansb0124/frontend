import { useEffect, useState } from "react";
import { getProductById } from "../../api/productApi";

export default function ProductDetail({ id }) {
    const [product, setProduct] = useState(null);

    useEffect(() => {
        getProductById(id).then(res => setProduct(res.data));
    }, [id]);

    if (!product) return <div>Loading...</div>;

    return (
        <div>
            <h3>{product.productName}</h3>
            <p>Price: ${product.price}</p>
        </div>
    );
}
