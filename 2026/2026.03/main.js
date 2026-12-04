const fs = require("fs");
const grid = fs.readFileSync(process.argv[2] ?? "./input.txt", "utf8")
    .trim()
    .split(/\r?\n/)
    .map(line => line.split(''));

const points = [];
const trees = new Set();

for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
        if (grid[y][x] === "#") {
            points.push({x, y});
            trees.add(`${x},${y}`);
        }
    }
}

let p1 = 0;
let p2 = 0;
for (let i = 0; i < points.length; i++) {
    const a = points[i];
    for (let z = i + 1; z < points.length; z++) {
        const b = points[z];
        const dx = b.x - a.x;
        const dy = b.y - a.y;

        const clockWise = {x: -dy, y: dx};
        const counterClockWise = {x: dy, y: -dx};

        const clockWiseC = {x: a.x + clockWise.x, y: a.y + clockWise.y}
        const closeWiseD = {x: b.x + clockWise.x, y: b.y + clockWise.y}
        const counterClockWiseC = {x: a.x + counterClockWise.x, y: a.y + counterClockWise.y}
        const counterClockWiseD = {x: b.x + counterClockWise.x, y: b.y + counterClockWise.y}

        if (trees.has(`${clockWiseC.x},${clockWiseC.y}`) && trees.has(`${closeWiseD.x},${closeWiseD.y}`)) {
            if (dx === 0 || dy === 0)
                p1++;
            p2++;
        }
        if (trees.has(`${counterClockWiseC.x},${counterClockWiseC.y}`) && trees.has(`${counterClockWiseD.x},${counterClockWiseD.y}`)) {
            if (dx === 0 || dy === 0)
                p1++;
            p2++;
        }
    }

}

console.log(p1 /4 );
console.log(p2 /4 );