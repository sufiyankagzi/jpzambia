import api from "../api/axios";

// GET ALL USERS
export const getUsers = async () => {
    const response = await api.get("/users");
    return response.data;
};

// GET USER BY ID
export const getUserById = async (id) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
};

// CREATE USER
export const createUser = async (data) => {
    const response = await api.post("/users", data);
    return response.data;
};

// UPDATE USER DETAILS
export const updateUser = async (id, data) => {
    const response = await api.put(`/users/${id}`, data);
    return response.data;
};

// CHANGE USER PASSWORD
export const changeUserPassword = async (id, password) => {
    const response = await api.patch(`/users/${id}/password`, {
        password
    });

    return response.data;
};

// DELETE USER
export const deleteUser = async (id) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
};