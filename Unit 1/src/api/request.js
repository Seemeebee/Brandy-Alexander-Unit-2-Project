export async function request(path, options = {}) {
    const response = await fetch(path, options);

    if (!response.ok) {
        throw new Error(`Request failed (${response.status}).`);
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

export function jsonRequest(method, data) {
    return {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    };
}