import { useEffect, useState } from "react";
import { getOrderById } from "../../api/orderApi";

export default function OrderDetail({ id }) {
    const [order, setOrder] = useState(null);

    useEffect(() => {
        getOrderById(id).then(res => setOrder(res.data));
    }, [id]);

    if (!order) return <div>Loading...</div>;

    return (
        <div>
            <h3>Order ID: {order.id}</h3>
            <p>Customer: {order.customerId}</p>
            <p>Status: {order.status}</p>
            <p>Products: {order.productIds.join(", ")}</p>
        </div>
    );
}
