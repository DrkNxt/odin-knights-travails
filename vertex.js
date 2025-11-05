class Vertex {
  /**
   * Creates a new vertex with the passed value and edges
   * @param {*} value
   * @param {Array<Vertex>} edges
   */
  constructor(value, edges = []) {
    this.value = value;
    if (Array.isArray(edges)) {
      this.edges = new Set(edges);
    } else {
      this.edges = new Set();
    }
  }

  /**
   * Add a list of vertices as edges to this vertex
   * @param {Array<Vertex>} edges
   */
  addEdges(edges) {
    for (let edge of edges) {
      this.edges.add(edge);
    }
  }

  /**
   * Remove a list of vertices as edges from this vertex
   * @param {Array<Vertex>} edges
   */
  removeEdges(edges) {
    for (let edge of edges) {
      this.edges.delete(edge);
    }
  }
}

export { Vertex };
