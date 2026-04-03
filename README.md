Implementing Dijkstra's Algorithm in JavaScript

This project demonstrates how to implement Dijkstra’s Algorithm in JavaScript to compute the shortest path distances from a starting node to all other nodes in a weighted graph.

 Objective

The goal of this project is to:

Understand how Dijkstra’s algorithm works
Implement it from scratch in JavaScript
Apply it to solve shortest-path problems in weighted graphs
 What is Dijkstra’s Algorithm?

Dijkstra’s Algorithm is a graph traversal algorithm used to find the shortest path between nodes in a graph with non-negative edge weights.

Key Idea:
Start from a source node
Repeatedly pick the closest unvisited node
Update distances to its neighbors (relaxation)
 Graph Representation

The graph is represented as an object:

const graph = {
  'A': { 'B': 4, 'C': 2 },
  'B': { 'A': 4, 'C': 5, 'D': 10 },
  'C': { 'A': 2, 'B': 5, 'D': 3 },
  'D': { 'B': 10, 'C': 3 }
};

Each key = node
Each value = neighbors with weights
 Implementation
function dijkstra(graph, start) {
  const distances = {};
  const visited = new Set();

  // Initialize distances
  for (const node in graph) {
    distances[node] = Infinity;
  }
  distances[start] = 0;

  while (true) {
    let current = null;

    // Find closest unvisited node
    for (const node in distances) {
      if (!visited.has(node)) {
        if (current === null || distances[node] < distances[current]) {
          current = node;
        }
      }
    }

    if (current === null || distances[current] === Infinity) break;

    visited.add(current);

    // Update neighbors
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

 Usage
const result = dijkstra(graph, 'A');
console.log(result);

 Output
{
  A: 0,
  B: 4,
  C: 2,
  D: 5
}

🔍 How It Works (Step-by-Step)
Initialize all distances to Infinity
Set the starting node distance to 0
Select the nearest unvisited node
Update distances to its neighbors
Mark the node as visited
Repeat until all nodes are processed
⏱ Time Complexity
O(V²) (due to linear search for the minimum distance node)

 Can be optimized to O((V + E) log V) using a priority queue (min-heap)

 Limitations
Does not work with negative edge weights
Less efficient for large graphs without optimization
🔮 Possible Improvements
Use a priority queue (min-heap) for better performance
Track and return the actual shortest paths, not just distances
Add visualization for learning purposes
 Learning Outcomes

By completing this task, you will:

Understand graph data structures
Learn how shortest path algorithms work
Gain experience implementing algorithms in JavaScript
Improve problem-solving skills
 Example Use Cases
GPS navigation systems
Network routing
Pathfinding in games
Logistics and delivery optimization
 License

MIT License — free to use and modify.