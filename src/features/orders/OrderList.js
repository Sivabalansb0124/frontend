import { useEffect, useState } from "react";
import { getOrders } from "../../api/orderApi";

export default function OrderList() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        getOrders().then(res => setOrders(res.data));
    }, []);

    return (
        <ul>
            {orders.map(o => (
                <li key={o.id}>
                    Customer: {o.customerId} | Status: {o.status} | Products: {o.productIds.join(", ")}
                </li>
            ))}
        </ul>
    );
}
