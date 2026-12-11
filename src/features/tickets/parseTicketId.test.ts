import { test, expect } from "vitest"
import {parseTicketId} from "./parseTicketId.ts";


test("при парсе приходит строка", () => {
    const res = parseTicketId("102")
    expect(res).toEqual(102)
})

test("при парсе приходит случайная строка", () => {
    const res = parseTicketId("fghjk")
    expect(res).toEqual(null)
})

test("при парсе приходит отрицательное число", () => {
    const res = parseTicketId("-2")
    expect(res).toEqual(null)
})