export function getUrl(): string {
    const rawUrl = 
        import.meta.env.VITE_API_URL ?? 
        (import.meta.env.DEV ? "localhost:3000" : "");
    const baseUrl = 
        rawUrl && !rawUrl.startsWith("http") ? `http://${rawUrl}` : rawUrl;
        return baseUrl
}
