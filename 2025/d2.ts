import { readFile } from "node:fs/promises";

const input = await readFile(process.argv[2] ?? "./2025/d2.input.txt", "utf8").then(
	(i) => i.trim(),
);

const ranges = input.split(",").map((range) => range.split("-").map(Number));

function isInvalid(id: string) {
	if (id.length % 2 !== 0) return false;

	const halfPoint = id.length / 2;
	const [p1, p2] = [id.substring(0, halfPoint), id.substring(halfPoint)];
	return p1 === p2;
}

let sum = 0;
for (const range of ranges) {
	for (let index = range[0]; index <= range[1]; index++) {
		if (isInvalid(index.toString())) sum += index;
	}
}

console.log("P1:", sum);
