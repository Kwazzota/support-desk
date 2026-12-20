import type {Ticket} from "./types.ts";
import type { TicketStatus } from "./types.ts";

type TicketListProps = {
    ticket: Ticket[],
    onSelect: (id:number) => void,
    onAddFav: (id:number) => void,
    favorites: number[],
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

function TicketList({ticket, onSelect, onAddFav, favorites}: TicketListProps) {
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
                            <button
                                onClick={() =>
                                    onAddFav(ticket.id)}>{favorites.includes(ticket.id)
                                        ? "Удалить из избранного"
                                        : "Добавить в избранное"}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </>
    )
}

export default TicketList