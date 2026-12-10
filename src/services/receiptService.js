const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

// =====================================
// HEADERS
// =====================================

const getHeaders = () => {

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const token =
        user.token ||
        user.accessToken ||
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

    return {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})
    };
};


// =====================================
// API REQUEST
// =====================================

const request = async (url, options = {}) => {

    const response = await fetch(url, {
        ...options,
        headers: {
            ...getHeaders(),
            ...options.headers
        }
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
    }

    return result;
};


// =====================================
// GET ALL RECEIPTS
// =====================================

export const getReceipts = async () => {
    return request(`${API_URL}/receipts`);
};


// =====================================
// GET SINGLE RECEIPT
// =====================================

export const getReceiptById = async (id) => {
    return request(`${API_URL}/receipts/${id}`);
};


// =====================================
// CREATE RECEIPT
// =====================================

export const createReceipt = async (data) => {
    return request(`${API_URL}/receipts`, {
        method: "POST",
        body: JSON.stringify(data)
    });
};


// =====================================
// UPDATE RECEIPT
// =====================================

export const updateReceipt = async (id, data) => {
    return request(`${API_URL}/receipts/${id}`, {
        method: "PUT",
        body: JSON.stringify(data)
    });
};


// =====================================
// DELETE RECEIPT
// =====================================

export const deleteReceipt = async (id) => {
    return request(`${API_URL}/receipts/${id}`, {
        method: "DELETE"
    });
};


// =====================================
// GET PARTY OUTSTANDING
// =====================================

export const getPartyOutstanding = async (
    partyId,
    excludeReceiptId = null
) => {

    let url = `${API_URL}/receipts/party/${partyId}/outstanding`;

    if (excludeReceiptId) {
        url += `?excludeReceiptId=${excludeReceiptId}`;
    }

    return request(url);
};