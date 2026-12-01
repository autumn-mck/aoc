import { open } from "node:fs/promises";

const input = await open(process.argv[2] ?? "./2025/d1.input.txt");

function test(line: string, batteriesLeft: number): string {
	const length = line.length;

	for (let testNum = 9; testNum > 0; testNum--) {
		if (batteriesLeft === 0) return "";
		const currentChar = testNum.toString();
		const index = line.indexOf(currentChar);
		if (index !== -1 && index < length - batteriesLeft + 1) {
			return currentChar + test(line.substring(index + 1), batteriesLeft - 1);
		}
	}

	return "";
}

let sumTwo = 0;
let sumTwelve = 0;
for await (const line of input.readLines()) {
	if (!line) continue;
	sumTwo += Number(test(line, 2));
	sumTwelve += Number(test(line, 12));
}

console.log("P1:", sumTwo);
console.log("P2:", sumTwelve);
