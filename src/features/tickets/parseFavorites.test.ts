import { test, expect } from 'vitest'
import { parseFavorites } from './parseFavorites'

test("Parsing normal data", () => {
    const result = parseFavorites("[101, 102]")
    expect(result).toEqual([101, 102])
})

test("Parsing empty array", () => {
    const result = parseFavorites("[]")
    expect(result).toEqual([])
})

test("Parsing null", () => {
    const result = parseFavorites(null)
    expect(result).toEqual([])
})

test("Parsing string", () => {
    const result = parseFavorites("hello")
    expect(result).toEqual([])
})

test("Parsing empty object", () => {
    const result = parseFavorites("{}")
    expect(result).toEqual([])
})

test("Parsing array with string and number in it", () => {
    const result = parseFavorites('[101, "102"]')
    expect(result).toEqual([])
})

test("Parsing array with negative number", () => {
    const result = parseFavorites('[-5, 102]')
    expect(result).toEqual([])
})

test("Parsing array with float number", () => {
    const result = parseFavorites('[1.5, 102]')
    expect(result).toEqual([])
})

test("Removes duplicate IDs and preserves their order", () => {
    const result = parseFavorites('[102, 101, 102]')
    expect(result).toEqual([102, 101])
})

test("Parsing array with zero", () => {
    const result = parseFavorites('[0, 102]')
    expect(result).toEqual([])
})