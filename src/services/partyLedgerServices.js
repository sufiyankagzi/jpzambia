
import axios from "axios";

const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

const getAuthConfig = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
    }
});

// GET PARTY LEDGER LIST
export const getPartyLedgerList = async (params = {}) => {
    const response = await axios.get(
        `${API_URL}/party-ledger`,
        {
            ...getAuthConfig(),
            params
        }
    );

    return response.data;
};

// GET SINGLE PARTY LEDGER
export const getPartyLedgerById = async (id, params = {}) => {
    const response = await axios.get(
        `${API_URL}/party-ledger/${id}`,
        {
            ...getAuthConfig(),
            params
        }
    );

    return response.data;
};
