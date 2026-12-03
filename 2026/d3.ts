import { readFile } from "node:fs/promises";

function countSquaresFrom(
	forest: string[],
	startX: number,
	startY: number,
	allowRotation: boolean,
) {
	let squareCount = 0;
	const maxSquareSize =
		Math.min(forest.length - startY, forest[0].length - startX) - 1;
	for (let squareSize = 1; squareSize <= maxSquareSize; squareSize++) {
		const maxRotation = allowRotation ? squareSize : 1;
		for (let rotation = 0; rotation < maxRotation; rotation++) {
			if (
				forest[startY][startX + rotation] === "#" &&
				forest[startY + squareSize - rotation][startX] === "#" &&
				forest[startY + squareSize][startX + squareSize - rotation] === "#" &&
				forest[startY + rotation][startX + squareSize] === "#"
			)
				squareCount++;
		}
	}

	return squareCount;
}

function countAllSquares(forest: string[], allowRotation: boolean) {
	let squareCount = 0;

	for (let x = 0; x < forest[0].length; x++) {
		for (let y = 0; y < forest.length; y++) {
			squareCount += countSquaresFrom(forest, x, y, allowRotation);
		}
	}

	return squareCount;
}

const input = await readFile(
	process.argv[2] ?? "./2026/d3.input.txt",
	"utf8",
).then((i) => i.trim().split("\n"));

console.log("P1:", countAllSquares(input, false));
console.log("P2:", countAllSquares(input, true));
