import axios from "axios";

const USER_API = "http://localhost:8080/users";

export const signup = (user) => axios.post(`${USER_API}/signup`, user);
export const login = (user) => axios.post(`${USER_API}/login`, user);
export const getUsers = () => axios.get(USER_API);
