export function getUrl(): string {
    const rawUrl = 
        import.meta.env.VITE_API_URL ?? 
        (import.meta.env.DEV ? "localhost:300" : "");
    const baseUrl = 
        rawUrl && !rawUrl.startsWit("http") ? `http://${rawUrl}` : rawUrl;
        return baseUrl
}
