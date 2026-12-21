#!/usr/bin/env bun

export const USAGE = `Usage: scout <question>

Answers a research question against the local corpus/ folder.
Nothing is wired up yet: see the build path in README.md.`;

export function main(argv: string[]): number {
	const question = argv.join(" ").trim();
	if (!question || question === "--help" || question === "-h") {
		console.log(USAGE);
		return question ? 0 : 1;
	}
	console.log(`Scout isn't built yet. Question received: ${question}`);
	return 0;
}

if (import.meta.main) {
	process.exit(main(Bun.argv.slice(2)));
}
