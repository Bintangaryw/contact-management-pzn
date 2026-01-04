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
