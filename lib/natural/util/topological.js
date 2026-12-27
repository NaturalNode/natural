/*
Copyright (c) 2014, Lee Wenzhu

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/

'use strict'

/**
 * a topo sort for a digraph
 * @param {Digraph}
 */
class Topological {
  constructor (g) {
    this.isDag = true
    this.sorted = topoSort(g.edges())
  }

  isDAG () {
    return this.isDag
  }

  /**
   * get ordered vertexs of digraph
   */
  order () {
    return this.sorted.slice()
  }
}

/**
 * Visit each vertex after its predecessors without using the call stack.
 * The incoming edge lists and traversal take O(V + E) time and space.
 */
function topoSort (edges) {
  const incoming = new Map()
  for (const edge of edges) {
    const from = edge.from()
    const to = edge.to()
    if (!incoming.has(from)) incoming.set(from, [])
    if (!incoming.has(to)) incoming.set(to, [])
    incoming.get(to).push(from)
  }

  const sorted = []
  const active = new Set()
  const finished = new Set()

  // Keep the original reverse discovery order for roots and edge order for ties.
  for (const root of Array.from(incoming.keys()).reverse()) {
    if (finished.has(root)) continue

    const stack = [{ vertex: root, next: 0 }]
    active.add(root)
    while (stack.length > 0) {
      const frame = stack[stack.length - 1]
      const parents = incoming.get(frame.vertex)
      if (frame.next === parents.length) {
        stack.pop()
        active.delete(frame.vertex)
        finished.add(frame.vertex)
        sorted.push(frame.vertex)
        continue
      }

      const parent = parents[frame.next++]
      if (active.has(parent)) {
        throw new Error('Cyclic dependency:' + JSON.stringify(parent))
      }
      if (!finished.has(parent)) {
        active.add(parent)
        stack.push({ vertex: parent, next: 0 })
      }
    }
  }
  return sorted
}

module.exports = Topological
