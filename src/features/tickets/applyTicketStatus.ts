import type {Ticket, UpdateTicketStatusInput} from "./types.ts";

export function applyTicketStatus (tickets: Ticket[], update: UpdateTicketStatusInput): Ticket[] {
    return tickets.map((ticket) =>
        ticket.id === update.id
            ? {...ticket, status: update.status}
            : ticket
    )
}