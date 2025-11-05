import { Vertex } from "./vertex.js";

class Graph {
  /**
   * Creates a new graph with the passed vertices
   * @param {Array<Vertex>} vertices
   */
  constructor(vertices = []) {
    if (Array.isArray(vertices)) {
      this.vertices = vertices;
    } else {
      this.vertices = [];
    }
  }

  /**
   * Add a list of vertices to this graph
   * @param {Array<Vertex>} vertices
   */
  addVertices(vertices) {
    this.vertices = this.vertices.concat(vertices);
  }

  /**
   * Remove a list of vertices from this graph
   * @param {Array<Vertex>} vertices
   */
  removeVertices(vertices) {
    this.vertices = this.vertices.filter((vertex) => !vertices.includes(vertex));
  }
}

export { Graph };
