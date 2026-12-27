'use strict'

import {
  EdgeWeightedDigraph,
  LongestPathTree,
  ShortestPathTree,
  Topological
} from 'lib/natural'

describe('Topological', function () {
  it('orders a long chain without exhausting the call stack', function () {
    const graph = new EdgeWeightedDigraph()
    const length = 6000
    for (let i = 0; i < length; i++) {
      graph.add(i, i + 1, 1)
    }

    const order = new Topological(graph).order()
    expect(order).toEqual(Array.from({ length: length + 1 }, (_, i) => i))
    expect(new ShortestPathTree(graph, 0).getDistTo(length)).toBe(length)
    expect(new LongestPathTree(graph, 0).getDistTo(length)).toBe(length)
  })

  it('preserves traversal order with shared predecessors and parallel edges', function () {
    const graph = new EdgeWeightedDigraph()
    graph.add(10, 20, 1)
    graph.add(10, 30, 1)
    graph.add(20, 40, 1)
    graph.add(20, 40, 2)
    graph.add(30, 40, 1)
    graph.add(70, 80, 1)

    expect(new Topological(graph).order()).toEqual([70, 80, 10, 20, 30, 40])
  })

  it('returns an empty order for an empty graph', function () {
    expect(new Topological(new EdgeWeightedDigraph()).order()).toEqual([])
  })

  it('reports the vertex revisited on a cycle', function () {
    const graph = new EdgeWeightedDigraph()
    graph.add(0, 1, 1)
    graph.add(1, 2, 1)
    graph.add(2, 0, 1)

    expect(() => new Topological(graph)).toThrowError('Cyclic dependency:2')
  })

  it('rejects a self-loop', function () {
    const graph = new EdgeWeightedDigraph()
    graph.add(0, 0, 1)

    expect(() => new Topological(graph)).toThrowError('Cyclic dependency:0')
  })
})
