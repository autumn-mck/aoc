import { open } from "node:fs/promises";

const input = await open(process.argv[2] ?? "./2025/d1.input.txt");

let zeroStopsCount = 0;
let zeroTicksCount = 0;
let position = 50;

function tick(direction: 1 | -1) {
	position += direction;
	position %= 100;
	if (position === -1) position = 99;
	if (position === 0) zeroTicksCount++;
}

function rotate(line: string) {
	const direction = line[0] === "L" ? -1 : 1;
	const distance = Number(line.slice(1));
	for (let i = 0; i < distance; i++) tick(direction);
	if (position === 0) zeroStopsCount++;
}

for await (const line of input.readLines()) {
	if (!line) continue;
	rotate(line);
}

// zeroTicksCount += zeroStopsCount;

console.log("Stops at zero (P1):", zeroStopsCount);
console.log("Ticks at zero (P2):", zeroTicksCount);
