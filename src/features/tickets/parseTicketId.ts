export function parseTicketId(id: string | null) {
    if (typeof id === 'string') {
        const num = Number(id)
        if (Number.isInteger(num) && num > 0) {
            return num
        }
    }

    return null
}