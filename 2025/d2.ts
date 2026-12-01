import { readFile } from "node:fs/promises";

const input = await readFile(
	process.argv[2] ?? "./2025/d2.input.txt",
	"utf8",
).then((i) => i.trim());

const ranges = input.split(",").map((range) => range.split("-").map(Number));

const opts = {
	valid: 0,
	repeatedOnce: 1,
	repeatedMore: 2,
} as const;

function isInvalid(id: string) {
	const halfPoint = id.length / 2;

	let noAllRepeated = true;
	let notHalfSame = true;
	for (let subdivision = 1; subdivision <= halfPoint; subdivision++) {
		let allRepeated = true;
		const testStr = id.substring(0, subdivision);
		for (let index = subdivision; index < id.length; index += subdivision) {
			const subSame = testStr === id.substring(index, index + subdivision);
			allRepeated = allRepeated && subSame;
			if (subdivision === halfPoint && subSame) notHalfSame = false;
		}
		noAllRepeated = noAllRepeated && !allRepeated;
	}
	if (!notHalfSame) return opts.repeatedOnce;
	else if (!noAllRepeated) return opts.repeatedMore;
	else return opts.valid;
}

let sumOnce = 0;
let sumMultiple = 0;
for (const range of ranges) {
	for (let index = range[0]; index <= range[1]; index++) {
		const validity = isInvalid(index.toString());
		if (validity === opts.repeatedOnce) sumOnce += index;
		else if (validity === opts.repeatedMore) sumMultiple += index;
	}
}

console.log("P1:", sumOnce);
console.log("P2:", sumOnce + sumMultiple);
