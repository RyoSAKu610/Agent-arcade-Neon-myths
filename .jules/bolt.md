## 2026-06-04 - Optimize Building Lookup
**Learning:** Pre-computing a 2D grid array for spatial lookups (O(1)) is significantly faster (~6.4x) than using Array.prototype.find (O(N)) for fixed building positions in the game loop.
**Action:** Use a 2D array grid for spatial mapping of static entities instead of dynamic Array searches.

## 2024-05-18 - Optimize BFS Algorithm with Flat Coordinates
**Learning:** In hot path BFS grid traversal, allocating objects inside closures (e.g. `directions.forEach({x, y})`) and creating Map keys via string interpolation (e.g. `${x},${y}`) causes measurable GC pauses. Replacing these with flat directional arrays (`dirX`, `dirY`) and 1D integer indexing (`y * width + x`) doubles performance.
**Action:** Always prefer 1D integer keys and primitive flat arrays over object allocation and string interpolation in hot loops (like pathfinding).
## 2024-05-19 - Caching Static Map Content using WeakMap
**Learning:** Generating the large HTML strings for static map elements (tiles, buildings, props) on every frame inside the game render loop causes severe CPU usage and GC pauses. Pre-calculating this once per map object and reusing it provides massive performance gains (~888x faster static generation).
**Action:** Use a `WeakMap` keyed by the underlying state object to memoize large, pure HTML string generation where the data structure does not change. Cache static components as separate properties (e.g., `{ tiles, buildings }`) to properly maintain the correct DOM interleaving and z-index with dynamic elements (like warps).
