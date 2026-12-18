import type {Ticket, TicketStatus} from "./types.ts";
import {getTicketStatus} from "./TicketList.tsx";
import {useState} from "react";

type TicketDetailsProps = {
    ticket: Ticket,
    onClose: () => void,
    onSave: (id: number, status: TicketStatus) => void,
    isSaving: boolean,
    isSaveSuccess: boolean,
    isSaveError: boolean,
}

function TicketDetails(props: TicketDetailsProps) {
    const {
        ticket,
        onClose,
        onSave,
        isSaving,
        isSaveSuccess,
        isSaveError,
    } = props

    const [ticketStatus, setTicketStatus] = useState(ticket.status)

    return (
        <div
            className="ticket-details"
        >
            <p className="ticket-details__status">{getTicketStatus(ticket.status)}</p>
            <label htmlFor="status">Новый статус заявки</label>
            <select
                id="status"
                disabled={isSaving}
                value={ticketStatus}
                onChange={(event) => {
                    const res = event.currentTarget.value
                    if (res === 'new' || res === "in_progress" || res === "closed") {
                        setTicketStatus(res)
                }}}
            >
                <option value="new">Новая</option>
                <option value="in_progress">В процессе</option>
                <option value="closed">Закрытая</option>
            </select>
            <button
                type="button"
                disabled={ticketStatus === ticket.status || isSaving}
                onClick={() => onSave(ticket.id, ticketStatus)}
            >
                Сохранить
            </button>
            {isSaving && (<p>Сохраняем...</p>)}
            {isSaveSuccess && (<p>Запрос выполнен успешно</p>)}
            {isSaveError && (<p>Не удалось сохранить статус</p>)}
            <p className="ticket-details__title">{ticket.title}</p>
            <p className="ticket-details__id">{ticket.id}</p>
            <button onClick={onClose}>Закрыть</button>
        </div>
    )
}

export default TicketDetails