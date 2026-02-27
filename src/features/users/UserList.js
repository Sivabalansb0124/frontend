import { useEffect, useState } from "react";
import { getUsers } from "../../api/userApi";

export default function UserList() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        getUsers().then(res => setUsers(res.data));
    }, []);

    return (
        <ul>
            {users.map(u => <li key={u.id}>{u.name} ({u.email})</li>)}
        </ul>
    );
}
