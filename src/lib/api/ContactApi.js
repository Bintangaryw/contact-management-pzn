export const createContact = async (token, { first_name, last_name, email, phone }) => {
    return await fetch(`${import.meta.env.VITE_API_PATH}/api/contacts`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: token,
        },
        body: JSON.stringify({ first_name, last_name, email, phone }),
    });
};

export const getContacts = async (token, { name, email, phone, page }) => {
    const url = new URL(`${import.meta.env.VITE_API_PATH}/api/contacts`);

    if (name) url.searchParams.append("name", name);
    if (email) url.searchParams.append("email", email);
    if (phone) url.searchParams.append("phone", phone);
    if (page) url.searchParams.append("page", page);

    return await fetch(url, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: token,
        },
    });
};

export const deleteContact = async (token, id) => {
    return await fetch(`${import.meta.env.VITE_API_PATH}/api/contacts/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: token,
        },
    });
};

export const getContactDetail = async (token, id) => {
    return await fetch(`${import.meta.env.VITE_API_PATH}/api/contacts/${id}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: token,
        },
    });
};

export const updateContactDetail = async (token, { id, first_name, last_name, email, phone }) => {
    return await fetch(`${import.meta.env.VITE_API_PATH}/api/contacts/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: token,
        },
        body: JSON.stringify({ id, first_name, last_name, email, phone }),
    });
};
