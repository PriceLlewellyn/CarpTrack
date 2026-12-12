import { getUrl } from "../Utils/apiRequests";

export async function getData(path: string, token: string) {
    const url = getUrl();

    try {
        const response = await fetch(`${url}/${path}`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("[GET] Fetch failed:", error);
        throw error;
    }
}

export async function postData<T = object>(path: string, data: T, token: string) {
    const url = getUrl();

    try {
        const response = await fetch(`${url}/${path}`, {
            body: JSON.stringify(data),
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        })

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("[POST] Fetch failed:", error);
        throw error;
    }
}

export async function post<T = object>(path: string, data: T) {
    const url = getUrl();

    try {
        const response = await fetch(`${url}/${path}`, {
            body: JSON.stringify(data),
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
        })

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("[POST] Fetch failed:", error);
        throw error;
    }
}