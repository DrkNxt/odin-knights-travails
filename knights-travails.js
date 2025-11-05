import { Graph } from "./graph.js";
import { Vertex } from "./vertex.js";

/**
 * Create a graph representation of a chess board of `size` with all possible moves for a knight as edges
 * @param {number} size
 * @returns A new graph representing the chess board
 */
function getBoard(size = 8) {
  const board = [];
  // Create all vertices without edges
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      board.push(new Vertex([i, j]));
    }
  }
  const boardGraph = new Graph(board);
  // Create edges for all vertices
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      const edges = [];
      const directions = [
        [1, 2],
        [1, -2],
        [-1, 2],
        [-1, -2],
        [2, 1],
        [2, -1],
        [-2, 1],
        [-2, -1],
      ];
      // For every direction, check if coordinates are out of bounds
      for (let direction of directions) {
        if (
          i + direction[0] >= 0 &&
          i + direction[0] < size &&
          j + direction[1] >= 0 &&
          j + direction[1] < size
        ) {
          // Add edge to list
          edges.push(board[(i + direction[0]) * size + (j + direction[1])]);
        }
      }
      boardGraph.vertices[i * size + j].addEdges(edges);
    }
  }
  return boardGraph;
}

/**
 * Get the shortest path for a knight to move from `start` to `end` on `board`
 * @param {Array<number>} start [x1,y1]
 * @param {Array<number>} end [x2,y2]
 * @param {Graph} board
 * @return {Array<Array<number>>}
 */
function knightMoves(start, end, board = chessBoard) {
  function convertPath(path) {
    return path[0] * boardSize + path[1];
  }

  const boardSize = Math.sqrt(board.vertices.length);
  const path = [];
  const prev = [];
  const queue = [];

  let startVertex = board.vertices[convertPath(start)];
  let endVertex = board.vertices[convertPath(end)];

  // If startVertex or endVertex don't exist, there is no path
  if (
    start[0] < 0 ||
    start[0] >= boardSize ||
    start[1] < 0 ||
    start[1] >= boardSize ||
    end[0] < 0 ||
    end[0] >= boardSize ||
    end[1] < 0 ||
    end[1] >= boardSize
  ) {
    console.log(`No possible path from [${start}] to [${end}]`);
    return path;
  }
  // If startVertex is endVertex shortest path is just startVertex
  if (startVertex.value === endVertex.value) {
    path.push(startVertex.value);
    return path;
  }

  queue.push(startVertex);
  prev[convertPath(start)] = null;

  while (queue.length >= 1) {
    const current = queue.pop();

    if (current.value === endVertex.value) {
      break;
    }

    for (let edge of current.edges) {
      const prevIndex = convertPath(edge.value);
      if (prev[prevIndex] === undefined) {
        prev[prevIndex] = current;
        queue.unshift(edge);
      }
    }
  }

  path.unshift(endVertex.value);
  for (
    let i = prev[convertPath(endVertex.value)];
    i !== undefined && i !== null;
    i = prev[convertPath(i.value)]
  ) {
    path.unshift(i.value);
  }

  if (path[0] !== startVertex.value) {
    console.log(`No possible path from [${start}] to [${end}]`);
    return [];
  }

  return path;
}

const chessBoard = getBoard();

export { knightMoves };
