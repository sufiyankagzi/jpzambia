
const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

const CHALLAN_URL = `${API_URL}/delivery-challans`;

// =====================================
// AUTH HEADERS
// =====================================

const getHeaders = () => {
    const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

    return token
        ? { Authorization: `Bearer ${token}` }
        : {};
};


// =====================================
// COMMON API HANDLER
// =====================================

const handleResponse = async (response) => {
    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.message || "Something went wrong"
        );
    }

    return result;
};


// =====================================
// GET ALL CHALLANS
// =====================================

export const getDeliveryChallans = async () => {
    const response = await fetch(CHALLAN_URL, {
        method: "GET",
        headers: getHeaders()
    });

    return handleResponse(response);
};


// =====================================
// GET SINGLE CHALLAN
// =====================================

export const getDeliveryChallanById = async (id) => {
    const response = await fetch(`${CHALLAN_URL}/${id}`, {
        method: "GET",
        headers: getHeaders()
    });

    return handleResponse(response);
};


// =====================================
// CREATE CHALLAN
// =====================================

export const createDeliveryChallan = async (data) => {
    const response = await fetch(CHALLAN_URL, {
        method: "POST",
        headers: {
            ...getHeaders(),
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    return handleResponse(response);
};


// =====================================
// UPDATE CHALLAN
// =====================================

export const updateDeliveryChallan = async (id, data) => {
    const response = await fetch(`${CHALLAN_URL}/${id}`, {
        method: "PUT",
        headers: {
            ...getHeaders(),
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    return handleResponse(response);
};


// =====================================
// DELETE CHALLAN
// =====================================

export const deleteDeliveryChallan = async (id) => {
    const response = await fetch(`${CHALLAN_URL}/${id}`, {
        method: "DELETE",
        headers: getHeaders()
    });

    return handleResponse(response);
};


// =====================================
// UPLOAD ATTACHMENTS
// =====================================

export const uploadChallanAttachments = async (id, files) => {
    const formData = new FormData();

    Array.from(files).forEach((file) => {
        formData.append("attachments", file);
    });

    const response = await fetch(
        `${CHALLAN_URL}/${id}/attachments`,
        {
            method: "POST",
            headers: getHeaders(),
            body: formData
        }
    );

    return handleResponse(response);
};


// =====================================
// DELETE ATTACHMENT
// =====================================

export const deleteChallanAttachment = async (attachmentId) => {
    const response = await fetch(
        `${CHALLAN_URL}/attachments/${attachmentId}`,
        {
            method: "DELETE",
            headers: getHeaders()
        }
    );

    return handleResponse(response);
};


// =====================================
// FILE URL
// =====================================

export const getAttachmentUrl = (filepath) => {
    if (!filepath) return "";

    const serverUrl = API_URL.replace(/\/api$/, "");

    return `${serverUrl}${filepath}`;
};
