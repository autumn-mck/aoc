import { readFile } from "node:fs/promises";

const pattern = "roygbv";

function calcDistance(from: string, to: string) {
	const indexFrom = pattern.indexOf(from);
	const indexTo = pattern.indexOf(to);
	if (indexFrom < indexTo) return indexTo - indexFrom;
	else return pattern.length + indexTo - indexFrom;
}

function runProgram(program: string) {
	let sum = 0;
	let currentChar = pattern[0];
	for (const nextChar of program) {
		sum += calcDistance(currentChar, nextChar);
		currentChar = nextChar;
	}
	return sum;
}

console.log("Test 1 should be 16, is", runProgram("obbvb"));
console.log("Test 2 should be 11, is", runProgram("roygbv"));
console.log("Test 3 should be 30, is", runProgram("vbgyor"));
console.log("Test 4 should be 35, is", runProgram("vvvvvv"));

const input = await readFile(
	process.argv[2] ?? "./2026/d2.input.txt",
	"utf8",
).then((i) => i.trim());

console.log("P1:", runProgram(input));

function findIdealProgram(inputProgram: string) {
	const letterCounts: Record<string, number> = {};
	pattern.split("").forEach((letter) => {
		letterCounts[letter] = 0;
	});
	inputProgram.split("").forEach((letter) => {
		letterCounts[letter]++;
	});

	const idealPatternOrder = [
		pattern[0],
		...pattern.substring(1).split("").reverse(),
	];
	const newProgram = idealPatternOrder
		.map((char) => char.repeat(letterCounts[char]))
		.join("");

	return newProgram;
}

console.log("P2:", runProgram(findIdealProgram(input)));
