import { test, expect } from "vitest"
import {sortTickets} from "./sortTickets.ts"
import type { Ticket } from "./types.ts"

const Tickets: Ticket[] = [
    {
        id: 2,
        title: "ticket num 2",
        status: "new",
    },
    {
        id: 10,
        title: "ticket num 10",
        status: "new",
    },
    {
        id: 3,
        title: "ticket num 3",
        status: "new",
    },
]

test("сортирует заявки по убыванию id", () => {
    const res = sortTickets(Tickets, "desc").map(ticket => ticket.id)
    expect(res).toEqual([10, 3, 2])
})

test("сортирует заявки по возрастанию id", () => {
    const res = sortTickets(Tickets, "asc").map(ticket => ticket.id)
    expect(res).toEqual([2, 3, 10])
})

test("сохраняет исходный массив", () => {
    const input = [...Tickets]
    sortTickets(input, "desc")
    expect(input.map(ticket => ticket.id)).toEqual([2, 10, 3])
})