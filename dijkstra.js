const graph = {
    A: [
        { node: "B", weight: 5 },
        { node: "C", weight: 10 },
    ],
    B: [
        { node: "A", weight: 5 },
        { node: "D", weight: 10 },
    ],

    C: [
        { node: "A", weight: 10 },
        { node: "D", weight: 1 },
    ],
    D: [
        { node: "B", weight: 10 },
        { node: "C", weight: 1 },
    ],
};

function copyGraph(graph) {
    const copy = {};
    for (const [key, value] of Object.entries(graph)) {
        copy[key] = [];
        const neighbors = graph[key];
        for (const neighbor of neighbors) {
            const newNeighbor = { ...neighbor };
            copy[key].push(newNeighbor);
        }
    }
    return copy;
}

function dijkstra(graph, source, target) {
    const dist = { [source]: 0 };
    const visited = new Set();
    const nodes = {};

    for (const key in graph) {
        nodes[key] = { node: key, parent: null };
    }

    while (true) {
        let current = null;
        let minDist = Infinity;

        for (const node in dist) {
            if (!visited.has(node) && dist[node] < minDist) {
                minDist = dist[node];
                current = node;
            }
        }

        if (!current || current === target) break;

        visited.add(current);

        for (const neighbor of graph[current]) {
            const newDist = dist[current] + neighbor.weight;

            if (
                dist[neighbor.node] === undefined ||
                newDist < dist[neighbor.node]
            ) {
                dist[neighbor.node] = newDist;
                nodes[neighbor.node].parent = nodes[current];
                nodes[neighbor.node].weight = neighbor.weight;
            }
        }
    }

    const path = [];
    let current = nodes[target];
    while (current) {
        path.push(current);
        current = current.parent;
    }

    path.reverse();

    let str = "";

    for (let i = 0; i < path.length - 1; i++) {
        str += `${path[i].node} --${path[i + 1].weight}--> `;
    }

    str += `${path[path.length - 1].node}`;

    return {
        dist,
        path: str
    };
}

console.log(dijkstra(graph, "A", "D"));
