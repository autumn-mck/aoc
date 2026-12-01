import { open } from "node:fs/promises";

const input = await open(process.argv[2] ?? "./2026/d1.input.txt");

const counters: Record<string, number> = {};

for await (const line of input.readLines()) {
	if (!line) continue;
	if (!counters[line]) counters[line] = 0;
	counters[line]++;
}

let max1: [string, number] = ["", -Infinity];
let max2: [string, number] = ["", -Infinity];
let max3: [string, number] = ["", -Infinity];

let min1: [string, number] = ["", Infinity];
let min2: [string, number] = ["", Infinity];
let min3: [string, number] = ["", Infinity];
for (const [key, value] of Object.entries(counters)) {
	if (value >= max1[1]) {
		max3 = max2;
		max2 = max1;
		max1 = [key, value];
	} else if (value >= max2[1]) {
		max3 = max2;
		max2 = [key, value];
	} else if (value > max3[1]) {
		max3 = [key, value];
	}

	if (value <= min1[1]) {
		min3 = min2;
		min2 = min1;
		min1 = [key, value];
	} else if (value <= min2[1]) {
		min3 = min2;
		min2 = [key, value];
	} else if (value < min3[1]) {
		min3 = [key, value];
	}
}

console.log("P1:", Number(max1[0]) * Number(max2[0]) * Number(max3[0]));
console.log("P2:", Number(min1[0]) * Number(min2[0]) * Number(min3[0]));
