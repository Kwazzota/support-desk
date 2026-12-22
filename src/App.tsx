import './App.css';
import TicketList from "./features/tickets/TicketList.tsx";
import fetchTickets from "./features/tickets/api.ts";
import type {Ticket, TicketStatus} from "./features/tickets/types.ts";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { sortTickets } from "./features/tickets/sortTickets.ts";
import { getDirection } from "./features/tickets/getDirection.ts";
import TicketDetails from "./features/tickets/TicketDetails.tsx";
import { parseTicketId } from "./features/tickets/parseTicketId.ts";
import { updateTicketStatus } from "./features/tickets/api.ts";
import {applyTicketStatus} from "./features/tickets/applyTicketStatus.ts";
import {parseFavorites} from "./features/tickets/parseFavorites.ts";

type TicketFilter = TicketStatus | "all"

function readTicketFilter(): TicketFilter {
    const status = new URLSearchParams(window.location.search).get("status");

    if (status === "new" || status === "closed" || status === "in_progress") {
        return status
    }
    else {
        return "all"
    }
}

function readTicketDirection() {
    const direction = new URLSearchParams(window.location.search).get("sort")

    return getDirection(direction)
}

function readTicket() {
    const ticket = new URLSearchParams(window.location.search).get("ticket")

    return parseTicketId(ticket)
}

function readFavorites() {
    const res = localStorage.getItem("favorites")

    return parseFavorites(res)
}

function readQ() {
    const q = new URLSearchParams(window.location.search).get("q")

    if (!q) {
        return ""
    }

    else {
        return q
    }
}

function App() {
  const [filter, setFilter] = useState<TicketFilter>(readTicketFilter);
  const [query, setQuery] = useState(readQ);
  const [direction, setDirection] = useState<"asc"|"desc">(readTicketDirection);
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(readTicket);
  const [favoriteTicketsIds, setFavoriteTicketsIds] = useState<number[]>(readFavorites);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState<boolean>(false);

  const ticketsQuery = useQuery({
      queryKey: ["tickets"],
      queryFn: fetchTickets,
  })

    const queryClient = useQueryClient()


    const statusMutation = useMutation({
        mutationFn: updateTicketStatus,
        onSuccess: data => {
            queryClient.setQueryData<Ticket[]>(["tickets"], oldData => {
                if (oldData === undefined) {
                    return undefined
                }

                return applyTicketStatus(oldData, data)
            })
        },
    })

  const queryString = query.trim().toLowerCase();

  function toggleFavorite(id: number) {
      const nextFavoritesIds = favoriteTicketsIds.includes(id)
        ? favoriteTicketsIds.filter(ticket_id => ticket_id !== id)
        :  [...favoriteTicketsIds, id]

      localStorage.setItem("favorites", JSON.stringify(nextFavoritesIds));

      setFavoriteTicketsIds(nextFavoritesIds);
  }

  function toggleCurrentTicket(ticket: number | null) {
        setSelectedTicketId(ticket)

        const url = new URL(window.location.href)

        if (ticket !== null) {
            url.searchParams.set("ticket", ticket.toString())
        }

        else {
            url.searchParams.delete("ticket")
        }

        if (ticket !== selectedTicketId && (statusMutation.isSuccess || statusMutation.isError)) {
            statusMutation.reset()
        }

        window.history.replaceState(window.history.state, '', url)
    }

  let listContent = null

  if (ticketsQuery.isPending) {
      listContent = <p>Загружаем заявки...</p>
  }

  else if (ticketsQuery.isLoadingError) {
      listContent = <p>Не удалось загрузить заявки</p>
  }

  else {
      const visibleTickets = ticketsQuery.data.filter(ticket =>
          (filter === 'all' || ticket.status === filter)
          && ticket.title.toLowerCase().includes(queryString)
          && (!showOnlyFavorites || favoriteTicketsIds.includes(ticket.id))
      )

      const selectedTicket = ticketsQuery.data.find(ticket => ticket.id === selectedTicketId)
      const isCurrentTicket = statusMutation.variables?.id === selectedTicketId

      listContent =
          <>
              {!showOnlyFavorites ? (<p>Всего в избранном {favoriteTicketsIds.length}</p>) : favoriteTicketsIds.length === 0 && (<p>В избранном пока нет заявок</p>)}
            {ticketsQuery.isRefetchError && (<p>Не удалось обновить заявки. Показаны последние загруженные данные</p>)}
              {ticketsQuery.data.length > 0 && visibleTickets.length === 0
                  ? (<p>По заданным условиям заявок не найдено</p>)
                  : (
                      <div>
                          <TicketList
                          ticket={sortTickets(visibleTickets, direction)}
                          onSelect={id => toggleCurrentTicket(id)}
                          onAddFav={id => toggleFavorite(id)}
                          favorites={favoriteTicketsIds}
                          />
                      </div>
                    )
              }
              <p>Показано {visibleTickets.length} из {ticketsQuery.data.length}</p>
              {selectedTicket &&
                  <TicketDetails
                      ticket={selectedTicket}
                      key={selectedTicket.id}
                      onClose={() => toggleCurrentTicket(null)}
                      onSave={(id, status) => {
                          statusMutation.mutate({ id, status })
                      }}
                      isSaving={statusMutation.isPending && isCurrentTicket}
                      isSaveError={statusMutation.isError && isCurrentTicket}
                      isSaveSuccess={statusMutation.isSuccess && isCurrentTicket}
                  />
              }
              {selectedTicketId !== null
                  && selectedTicket === undefined
                  && (<p>Заявка {selectedTicketId} не найдена</p>)
              }
          </>
  }

  function toggleFilter(status: TicketFilter) {
      setFilter(status);

      const url = new URL(window.location.href)

      if (status === "all") {
          url.searchParams.delete("status");
      }

      else {
          url.searchParams.set("status", status)
      }

      window.history.replaceState(window.history.state, '', url)
  }

  function toggleSearch(q: string) {
      setQuery(q)

      const qry = new URL(window.location.href)

      if (q === "") {
          qry.searchParams.delete("q")
      } else {
          qry.searchParams.set("q", q)
      }

      window.history.replaceState(window.history.state, '', qry)
  }

  function toggleDirection(direction: "asc" | "desc") {
      setDirection(direction)

      const url = new URL(window.location.href)

      if (direction === "asc") {
          url.searchParams.set("sort", direction)
      }

      else {
          url.searchParams.delete("sort")
      }

      window.history.replaceState(window.history.state, '', url)
  }

  return (
      <main>
        <header>
          <h1>Support Desk</h1>
          <p>Система управления заявками команды поддержки</p>
        </header>
        <section>
          <h2>Заявки</h2>
            <label htmlFor="ticket-search">Поиск по теме</label>
            <input
                id="ticket-search"
                value={query}
                onInput={
                    event => {
                        toggleSearch(event.currentTarget.value)
                    }
                }
                type="text" placeholder="Поиск по теме"/>
            <span className="filter">
                <label htmlFor="select">Порядок по ID</label>
                <select
                    id="select"
                    value={direction}
                    title="Порядок по ID"
                    onChange={event => {
                        const res = getDirection(event.currentTarget.value)
                        toggleDirection(res)
                    }}
                >
                    <option
                        value="desc"
                    >
                        По убыванию
                    </option>
                    <option
                        value="asc"
                    >
                        По возрастанию
                    </option>
                </select>
                <button
                    className="filter-button"
                    aria-pressed={filter === 'all'}
                    onClick={() => toggleFilter('all')}
                >
                    Все
                </button>
                <button
                    className="filter-button"
                    aria-pressed={filter === 'new'}
                    onClick={() => {
                        toggleFilter('new')
                    }}
                >
                    Новые
                </button>
                <button
                    className="filter-button"
                    aria-pressed={filter === 'in_progress'}
                    onClick={() => {
                        toggleFilter('in_progress')
                    }}
                >
                    В работе
                </button>
                <button
                    className="filter-button"
                    aria-pressed={filter === 'closed'}
                    onClick={() => {
                        toggleFilter('closed')
                    }}
                >
                    Закрытые
                </button>
                <button
                    onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
                    aria-pressed={showOnlyFavorites}
                >
                    Избранные
                </button>
                <button
                    disabled={ticketsQuery.isFetching}
                    onClick={() =>
                        ticketsQuery.refetch()}
                >
                    {ticketsQuery.isRefetching ? "Обновляем..." : "Обновить заявки"}
                </button>
            </span>
            {listContent}
            </section>
      </main>
  )
}

export default App