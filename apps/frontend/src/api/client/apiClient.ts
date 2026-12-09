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