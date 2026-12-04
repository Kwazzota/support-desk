export function getDirection(value: string | null): "asc" | "desc" {
    if (value==="asc") {
        return "asc"
    }
    return "desc"
}