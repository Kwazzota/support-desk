import type { Ticket } from "./types.ts";
import {getTicketStatus} from "./TicketList.tsx";

type TicketDetailsProps = {
    ticket: Ticket,
    onClose: () => void,
}

function TicketDetails(props: TicketDetailsProps) {
    const {
        ticket,
        onClose
    } = props

    return (
        <div
            className="ticket-details"
        >
            <p className="ticket-details__status">{getTicketStatus(ticket.status)}</p>
            <p className="ticket-details__title">{ticket.title}</p>
            <p className="ticket-details__id">{ticket.id}</p>
            <button onClick={onClose}>Закрыть</button>
        </div>
    )
}

export default TicketDetails