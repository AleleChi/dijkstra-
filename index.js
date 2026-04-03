function dijkstra(graph, start) {
  const distances = {};
  const visited = new Set();

  // Step 1: Initialize all distances to Infinity, start node to 0
  for (const node in graph) {
    distances[node] = Infinity;
  }
  distances[start] = 0;

  while (true) {
    // Step 2: Pick the unvisited node with the smallest known distance
    let current = null;
    for (const node in distances) {
      if (!visited.has(node)) {
        if (current === null || distances[node] < distances[current]) {
          current = node;
        }
      }
    }

    // Step 3: If no reachable node found, we're done
    if (current === null || distances[current] === Infinity) break;

    // Step 4: Mark as visited
    visited.add(current);

    // Step 5: Relax all neighbors
    for (const neighbor in graph[current]) {
      if (visited.has(neighbor)) continue;

      const newDist = distances[current] + graph[current][neighbor];
      if (newDist < distances[neighbor]) {
        distances[neighbor] = newDist;
      }
    }
  }

  return distances;
}

// --- Test it ---
const graph = {
  'A': { 'B': 4, 'C': 2 },
  'B': { 'A': 4, 'C': 5, 'D': 10 },
  'C': { 'A': 2, 'B': 5, 'D': 3 },
  'D': { 'B': 10, 'C': 3 }
};

console.log(dijkstra(graph, 'A'));
// Output: { A: 0, B: 4, C: 2, D: 5 }