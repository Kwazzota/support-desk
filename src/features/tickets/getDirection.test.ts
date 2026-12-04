import { test, expect } from "vitest"
import {getDirection} from "./getDirection.ts";

test("ascend direction", () => {
    const res = getDirection("asc")
    expect(res).toBe("asc")
})

test("descend direction", () => {
    const res = getDirection("desc")
    expect(res).toBe("desc")
})

test("null not direction", () => {
    const res = getDirection(null)
    expect(res).toBe("desc")
})

test("random string not direction", () => {
    const res = getDirection("hello")
    expect(res).toBe("desc")
})