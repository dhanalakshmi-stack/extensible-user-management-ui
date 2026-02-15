import axios from "axios";

const API = "https://extensible-user-management-ui.onrender.com/users";

export const getUsers = () => axios.get(API);

export const createUser = (data:any) => axios.post(API, data);

export const deleteUser = (id:number) => axios.delete(`${API}/${id}`);

// 🔥 NEW
export const updateUser = (id:number, data:any) =>
  axios.put(`${API}/${id}`, data);
