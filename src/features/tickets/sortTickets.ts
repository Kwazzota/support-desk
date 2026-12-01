import type { Ticket } from "./types.ts";

export function sortTickets(tickets: Ticket[], direction: "desc" | "asc"): Ticket[] {
    if (direction === "asc") {
        return tickets.toSorted((a,b) => a.id - b.id)
    }

    return tickets.toSorted((a,b) => b.id - a.id)
}