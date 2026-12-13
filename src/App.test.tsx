// @vitest-environment jsdom

import { test, expect, vi, afterEach } from "vitest"
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import App from "./App.tsx";

afterEach(() => vi.unstubAllGlobals())

test("Открывает и закрывает карточку заявки", async ()=> {
    const tickets = [
        {
            "id": 102,
            "title": "Не удаётся прикрепить файл",
            "status": "in_progress",
        }
    ]

    const response = Response.json(tickets)
    vi.stubGlobal("fetch", async () => response)

    const queryClient = new QueryClient()

    render(
        <QueryClientProvider client={queryClient}>
            <App />
        </QueryClientProvider>
    )

    const button = await screen.findByRole("button", { name: tickets[0].title } )
    const closeButtonHidden = screen.queryByRole("button", { name: "Закрыть" })
    expect(closeButtonHidden).toBeNull()

    const user = userEvent.setup()
    await user.click(button)
    const closeButtonShown = await screen.findByRole("button", { name: "Закрыть" } )

    await user.click(closeButtonShown)
    const res = screen.queryByRole("button", { name: "Закрыть" })
    expect(res).toBeNull()
    screen.getByRole("button", { name: tickets[0].title } )
})