## 2026-06-04 - Optimize Building Lookup
**Learning:** Pre-computing a 2D grid array for spatial lookups (O(1)) is significantly faster (~6.4x) than using Array.prototype.find (O(N)) for fixed building positions in the game loop.
**Action:** Use a 2D array grid for spatial mapping of static entities instead of dynamic Array searches.

## 2024-05-18 - Optimize BFS Algorithm with Flat Coordinates
**Learning:** In hot path BFS grid traversal, allocating objects inside closures (e.g. `directions.forEach({x, y})`) and creating Map keys via string interpolation (e.g. `${x},${y}`) causes measurable GC pauses. Replacing these with flat directional arrays (`dirX`, `dirY`) and 1D integer indexing (`y * width + x`) doubles performance.
**Action:** Always prefer 1D integer keys and primitive flat arrays over object allocation and string interpolation in hot loops (like pathfinding).

## 2024-08-09 - Optimize UI rendering inside game loop
**Learning:** Generating large string template chunks (like iterating over map tiles, buildings, and props) inside a highly frequent loop like `renderMap` causes severe CPU string allocation and garbage collection overhead. Using a `WeakMap` to cache the string values drops the execution time drastically (from ~648ms to ~4ms over 50k iterations).
**Action:** Memoize large, static HTML string chunks with a `WeakMap` keyed by the data object when repeatedly rendering them.
