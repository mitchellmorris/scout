import { describe, expect, test } from "bun:test";
import { main } from "../src/cli.ts";

describe("main", () => {
	test("fails with usage when no question is given", () => {
		expect(main([])).toBe(1);
	});

	test("accepts a question", () => {
		expect(main(["what", "changed?"])).toBe(0);
	});
});
