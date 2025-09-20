function knightMoves(start, end) {
    let resultFound = false;
    let FIFO = [start];
    let knownPossitions = [start];
    let track = [[start]];

    // parent tracker (childKey -> parentCoords)
    let parents = {};

    if (
        start[0] > 7 || start[0] < 0 || start[1] > 7 || start[1] < 0 ||
        end[0] > 7 || end[0] < 0 || end[1] > 7 || end[1] < 0
    ) {
        return null;
    }

    while (!resultFound && FIFO.length > 0) {
        let x = FIFO[0][0];
        let y = FIFO[0][1];

        FIFO.shift();
        let bubble = [];

        // (x+2, y-1)
        if ((x + 2) <= 7 && (y - 1) >= 0) {
            let pass = true;
            for (let result of knownPossitions) {
                if ((x + 2) === result[0] && (y - 1) === result[1]) {
                    pass = false;
                }
            }
            if (pass) {
                knownPossitions.push([x + 2, y - 1]);
                FIFO.push([x + 2, y - 1]);
                parents[[x + 2, y - 1]] = [x, y]; // store parent
                if ((x + 2) === end[0] && (y - 1) === end[1]) resultFound = true;
                bubble.push([x + 2, y - 1]);
            }
        }

        // (x+2, y+1)
        if ((x + 2) <= 7 && (y + 1) <= 7) {
            let pass = true;
            for (let result of knownPossitions) {
                if ((x + 2) === result[0] && (y + 1) === result[1]) {
                    pass = false;
                }
            }
            if (pass) {
                knownPossitions.push([x + 2, y + 1]);
                FIFO.push([x + 2, y + 1]);
                parents[[x + 2, y + 1]] = [x, y];
                if ((x + 2) === end[0] && (y + 1) === end[1]) resultFound = true;
                bubble.push([x + 2, y + 1]);
            }
        }

        // (x-2, y-1)
        if ((x - 2) >= 0 && (y - 1) >= 0) {
            let pass = true;
            for (let result of knownPossitions) {
                if ((x - 2) === result[0] && (y - 1) === result[1]) {
                    pass = false;
                }
            }
            if (pass) {
                knownPossitions.push([x - 2, y - 1]);
                FIFO.push([x - 2, y - 1]);
                parents[[x - 2, y - 1]] = [x, y];
                if ((x - 2) === end[0] && (y - 1) === end[1]) resultFound = true;
                bubble.push([x - 2, y - 1]);
            }
        }

        // (x-2, y+1)
        if ((x - 2) >= 0 && (y + 1) <= 7) {
            let pass = true;
            for (let result of knownPossitions) {
                if ((x - 2) === result[0] && (y + 1) === result[1]) {
                    pass = false;
                }
            }
            if (pass) {
                knownPossitions.push([x - 2, y + 1]);
                FIFO.push([x - 2, y + 1]);
                parents[[x - 2, y + 1]] = [x, y];
                if ((x - 2) === end[0] && (y + 1) === end[1]) resultFound = true;
                bubble.push([x - 2, y + 1]);
            }
        }

        // (x+1, y-2)
        if ((x + 1) <= 7 && (y - 2) >= 0) {
            let pass = true;
            for (let result of knownPossitions) {
                if ((x + 1) === result[0] && (y - 2) === result[1]) {
                    pass = false;
                }
            }
            if (pass) {
                knownPossitions.push([x + 1, y - 2]);
                FIFO.push([x + 1, y - 2]);
                parents[[x + 1, y - 2]] = [x, y];
                if ((x + 1) === end[0] && (y - 2) === end[1]) resultFound = true;
                bubble.push([x + 1, y - 2]);
            }
        }

        // (x+1, y+2)
        if ((x + 1) <= 7 && (y + 2) <= 7) {
            let pass = true;
            for (let result of knownPossitions) {
                if ((x + 1) === result[0] && (y + 2) === result[1]) {
                    pass = false;
                }
            }
            if (pass) {
                knownPossitions.push([x + 1, y + 2]);
                FIFO.push([x + 1, y + 2]);
                parents[[x + 1, y + 2]] = [x, y];
                if ((x + 1) === end[0] && (y + 2) === end[1]) resultFound = true;
                bubble.push([x + 1, y + 2]);
            }
        }

        // (x-1, y-2)
        if ((x - 1) >= 0 && (y - 2) >= 0) {
            let pass = true;
            for (let result of knownPossitions) {
                if ((x - 1) === result[0] && (y - 2) === result[1]) {
                    pass = false;
                }
            }
            if (pass) {
                knownPossitions.push([x - 1, y - 2]);
                FIFO.push([x - 1, y - 2]);
                parents[[x - 1, y - 2]] = [x, y];
                if ((x - 1) === end[0] && (y - 2) === end[1]) resultFound = true;
                bubble.push([x - 1, y - 2]);
            }
        }

        // (x-1, y+2)
        if ((x - 1) >= 0 && (y + 2) <= 7) {
            let pass = true;
            for (let result of knownPossitions) {
                if ((x - 1) === result[0] && (y + 2) === result[1]) {
                    pass = false;
                }
            }
            if (pass) {
                knownPossitions.push([x - 1, y + 2]);
                FIFO.push([x - 1, y + 2]);
                parents[[x - 1, y + 2]] = [x, y];
                if ((x - 1) === end[0] && (y + 2) === end[1]) resultFound = true;
                bubble.push([x - 1, y + 2]);
            }
        }

        // store layer
        if (bubble.length > 0) track.push(bubble);
    }

    // reconstruct path
    let route = [];
    let step = end;
    while (step) {
        route.unshift(step);
        step = parents[step];
    }

    console.log("Route:", route);
    return route;
}

knightMoves([0, 0], [5, 3]);
