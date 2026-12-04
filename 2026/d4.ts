import { open } from "node:fs/promises";

const input = await open(process.argv[2] ?? "./2026/d4.input.txt");

function checkInstructionsValid(barcode: string, instructions: string) {
	const decidedInstructions = instructions.split("");
	for (let index = 0; index < barcode.length; index++) {
		if (barcode[index] === "?") continue;
		const instructionsIndex = index % decidedInstructions.length;
		const instructionsChar = decidedInstructions[instructionsIndex];
		if (instructionsChar === "?")
			decidedInstructions[instructionsIndex] = barcode[index];
		else if (instructionsChar !== barcode[index]) return false;
	}

	return decidedInstructions;
}

function getShortestInstructions(barcode: string) {
	for (let len = 1; len <= barcode.length; len++) {
		const instructions = barcode.substring(0, len);
		const decidedInstructions = checkInstructionsValid(barcode, instructions);
		if (decidedInstructions) return len;
	}
	return barcode.length;
}

let sum = 0;
let giantBarcode = "";
for await (const barcode of input.readLines()) {
	if (!barcode) continue;
	giantBarcode += barcode;
	sum += getShortestInstructions(barcode);
}

console.log("P1:", sum);
console.log("P2:", getShortestInstructions(giantBarcode));
