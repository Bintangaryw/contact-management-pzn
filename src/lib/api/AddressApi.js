export const createAddress = async (token, id, { street, city, province, country, postal_code }) => {
    return await fetch(`${import.meta.env.VITE_API_PATH}/api/contacts/${id}/addresses`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: token,
        },
        body: JSON.stringify({ street, city, province, country, postal_code }),
    });
};

export const getAllAddresses = async (token, id) => {
    return await fetch(`${import.meta.env.VITE_API_PATH}/api/contacts/${id}/addresses`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: token,
        },
    });
};

export const getAddressDetail = async (token, id, addressId) => {
    return await fetch(`${import.meta.env.VITE_API_PATH}/api/contacts/${id}/addresses/${addressId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: token,
        },
    });
};

export const updateAddress = async (token, id, addressId, { street, city, province, country, postal_code }) => {
    return await fetch(`${import.meta.env.VITE_API_PATH}/api/contacts/${id}/addresses/${addressId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: token,
        },
        body: JSON.stringify({ street, city, province, country, postal_code }),
    });
};

export const deleteAddress = async (token, contactId, addressId) => {
    return await fetch(`${import.meta.env.VITE_API_PATH}/api/contacts/${contactId}/addresses/${addressId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: token,
        },
    });
};
