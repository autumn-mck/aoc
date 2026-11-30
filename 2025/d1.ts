import { open } from "node:fs/promises";

const input = await open(process.argv[2] ?? "./2025/d1.input.txt");

let zeroStopsCount = 0;
let zeroTicksCount = 0;
let position = 50;

function rotate(line: string) {
	const direction = line[0] === "L" ? -1 : 1;
	const distance = Number(line.slice(1));
	const change = direction * distance
	position += change;
	zeroTicksCount += Math.floor(Math.abs(change / 100));
	if (position > 100) zeroTicksCount++;
	position %= 100;
	if (position < 0) {
		position += 100;
		// console.log(position,distance)
		if (position + distance !== 100) zeroTicksCount++;
	}
	if (position === 0) {
		zeroStopsCount++;
		zeroTicksCount++;
	}
	console.log(line, zeroTicksCount, position)
}

for await (const line of input.readLines()) {
	if (!line) continue;
	rotate(line);
}

// zeroTicksCount += zeroStopsCount;

console.log("Stops at zero:", zeroStopsCount);
console.log("Ticks at zero:", zeroTicksCount);
