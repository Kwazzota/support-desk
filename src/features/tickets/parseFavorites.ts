export function parseFavorites(value: string | null): number[] {
    if (value === null) {
        return []
    }

    try {
        const res:unknown = JSON.parse(value)

        if (Array.isArray(res)) {
            for (const item of res) {
                if (typeof item !== 'number') {
                    return []
                }

                if (item <= 0 || !Number.isInteger(item)) {
                    return []
                }
            }

            return [...new Set(res)]
        }

        else {
            return []
        }
    }
    catch {
        return []
    }
}
