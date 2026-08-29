## 2026-06-04 - Optimize Building Lookup
**Learning:** Pre-computing a 2D grid array for spatial lookups (O(1)) is significantly faster (~6.4x) than using Array.prototype.find (O(N)) for fixed building positions in the game loop.
**Action:** Use a 2D array grid for spatial mapping of static entities instead of dynamic Array searches.

## 2024-05-18 - Optimize BFS Algorithm with Flat Coordinates
**Learning:** In hot path BFS grid traversal, allocating objects inside closures (e.g. `directions.forEach({x, y})`) and creating Map keys via string interpolation (e.g. `${x},${y}`) causes measurable GC pauses. Replacing these with flat directional arrays (`dirX`, `dirY`) and 1D integer indexing (`y * width + x`) doubles performance.
**Action:** Always prefer 1D integer keys and primitive flat arrays over object allocation and string interpolation in hot loops (like pathfinding).

## 2024-05-18 - Optimize Render Loop String Allocations
**Learning:** In a hot path like a game render loop, regenerating large static HTML strings (e.g. mapping and joining hundreds of tiles) causes severe CPU and garbage collection overhead.
**Action:** Use a `WeakMap` keyed by the data object to memoize static string components, reducing repetitive mapping and array spread operations to O(1) cache lookups, improving render time drastically (e.g., from ~1.4ms to ~0.001ms in isolated microbenchmarks).
