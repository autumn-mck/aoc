import { readFile } from "node:fs/promises";

function countSquaresFrom(forest: string[], startX: number, startY: number) {
  if (forest[startY][startX] !== "#") return 0;

  let squareCount = 0;
  const maxSquareSize = Math.min(forest.length - startY, forest[0].length - startX) - 1;
  for (let squareSize = 1; squareSize <= maxSquareSize; squareSize++) {
    if (forest[startY + squareSize][startX] === "#" &&forest[startY + squareSize][startX + squareSize] === "#" && forest[startY][startX + squareSize] === "#") squareCount++;
  }

  return squareCount;
}

function countAllSquares(forest: string[]) {
  let squareCount = 0;

  for (let x = 0; x < forest[0].length; x++) {
    for (let y = 0; y < forest.length; y++) {
      squareCount += countSquaresFrom(forest, x, y);
    }
  }

  return squareCount;
}

const input = await readFile(
	process.argv[2] ?? "./2026/d3.input.txt",
	"utf8",
).then((i) => i.trim().split("\n"));

console.log("P1:", countAllSquares(input));
