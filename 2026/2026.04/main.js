const fs = require("fs");
const input = fs.readFileSync(process.argv[2] ?? "./input.txt", "utf8").trim();
const p1 = input.split(/\r?\n/);
const p2 = [input.replace(/\r?\n/g, "")];

console.log(totalInstructions(p1));
console.log(totalInstructions(p2));

function totalInstructions(barcodes) {
    let total = 0;
    for (const barcode of barcodes) {
        total += minInstructions(barcode);
    }
    return total;
}

function minInstructions(barcode) {
    const colors = barcode.split("");
    for (let period = 1; period <= colors.length; period++) {
        const columns = groupByColumn(colors, period);
        if ([...columns.values()].every(isColumnConsistent)) {
            return period;
        }
    }
    return colors.length;
}

function groupByColumn(colors, period) {
    const columns = new Map();
    colors.forEach((color, index) => {
        const column = index % period;
        if (!columns.has(column)) columns.set(column, []);
        columns.get(column).push(color);
    });
    return columns;
}

function isColumnConsistent(column) {
    const knownColors = column.filter(color => color !== "?");
    return knownColors.every(color => color === knownColors[0]);
}