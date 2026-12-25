// @vitest-environment jsdom

import { test, expect, vi, afterEach } from "vitest"
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import { render, screen, cleanup } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import App from "./App.tsx";

afterEach(() => {
    vi.unstubAllGlobals()
    localStorage.clear()
    cleanup()
})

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

test("Добавление заявки в избранное", async ()=> {
    const tickets = [
        {
            "id": 102,
            "title": "Не удаётся прикрепить файл",
            "status": "in_progress",
        }
    ]

    const response = Response.json(tickets)
    vi.stubGlobal("fetch", async () => response)

    const qClient = new QueryClient()
    render(
        <QueryClientProvider client={qClient}>
            <App />
        </QueryClientProvider>
    )

    const buttonAdd = await screen.findByRole("button", { name: "Добавить в избранное" } )
    expect(screen.queryByText("Всего в избранном 0")).not.toBeNull()

    const user = userEvent.setup()
    await user.click(buttonAdd)

    expect(screen.queryByText("Удалить из избранного")).not.toBeNull()
    expect(screen.queryByText("Всего в избранном 1")).not.toBeNull()
    expect(localStorage.getItem("favorites")).toEqual('[102]')
})

test("Удаление заявки из избранного", async () => {
    const tickets = [
        {
            "id": 102,
            "title": "Не удается прикрепить файл",
            "status": "in_progress",
        }
    ]

    const response = Response.json(tickets)
    vi.stubGlobal("fetch", async () => response)

    const qClient = new QueryClient()
    localStorage.setItem("favorites", '[102]')
    render(
        <QueryClientProvider client={qClient}>
            <App/>
        </QueryClientProvider>
    )

    const buttonDel = await screen.findByRole("button", { name: "Удалить из избранного" } )
    expect(buttonDel).not.toBeNull()
    expect(screen.getByText("Всего в избранном 1")).not.toBeNull()

    const user = userEvent.setup()
    await user.click(buttonDel)

    expect(screen.getByText("Добавить в избранное")).not.toBeNull()
    expect(screen.getByText("Всего в избранном 0")).not.toBeNull()
    expect(localStorage.getItem("favorites")).toEqual("[]")
})

test("Восстанавливает избранное после повторного открытия приложения", async () => {
    const tickets = [
        {
            "id": 102,
            "title": "Не удается прикрепить файл",
            "status": "in_progress",
        }
    ]

    vi.stubGlobal("fetch", async () => Response.json(tickets))
    const qClient = new QueryClient()

    const { unmount } = render (
        <QueryClientProvider client={qClient}>
            <App/>
        </QueryClientProvider>
    )

    const addButton = await screen.findByRole("button", { name: "Добавить в избранное" } )
    const user = userEvent.setup()
    await user.click(addButton)

    expect(localStorage.getItem("favorites")).toEqual("[102]")

    unmount()

    const newQueryClient = new QueryClient()

    render (
        <QueryClientProvider client={newQueryClient}>
            <App/>
        </QueryClientProvider>
    )

    expect(await screen.findByText("Удалить из избранного")).not.toBeNull()
    expect(screen.getByText("Всего в избранном 1")).not.toBeNull()
})