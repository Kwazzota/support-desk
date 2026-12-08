import type {Ticket} from "./types.ts";
import type { TicketStatus } from "./types.ts";

type TicketListProps = {
    ticket: Ticket[],
    onSelect: (id:number) => void,
}

export function getTicketStatus(status: TicketStatus) {
    switch(status) {
        case "new": {
            return "Новая заявка 🔴"
        }
        case "in_progress": {
            return "Задача уже выполняется🟡"
        }
        case "closed": {
            return "Заявка закрыта🟢"
        }
    }
}

function TicketList({ticket, onSelect}: TicketListProps) {
    return (
        <>
            {ticket.length < 1 && <p>Заявок пока нет</p>}
            {ticket.length > 0 && (
                <ul className="ticket-list">
                    {ticket.map(ticket => (
                        <li className="ticket-item" key={ticket.id}>
                            <p>{ticket.id}</p>
                            <button onClick={() => onSelect(ticket.id)}>{ticket.title}</button>
                            <p>{getTicketStatus(ticket.status)}</p>
                        </li>
                    ))}
                </ul>
            )}
        </>
    )
}

export default TicketList