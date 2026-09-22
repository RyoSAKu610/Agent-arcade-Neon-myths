## 2026-06-04 - Optimize Building Lookup
**Learning:** Pre-computing a 2D grid array for spatial lookups (O(1)) is significantly faster (~6.4x) than using Array.prototype.find (O(N)) for fixed building positions in the game loop.
**Action:** Use a 2D array grid for spatial mapping of static entities instead of dynamic Array searches.

## 2024-05-18 - Optimize BFS Algorithm with Flat Coordinates
**Learning:** In hot path BFS grid traversal, allocating objects inside closures (e.g. `directions.forEach({x, y})`) and creating Map keys via string interpolation (e.g. `${x},${y}`) causes measurable GC pauses. Replacing these with flat directional arrays (`dirX`, `dirY`) and 1D integer indexing (`y * width + x`) doubles performance.
**Action:** Always prefer 1D integer keys and primitive flat arrays over object allocation and string interpolation in hot loops (like pathfinding).

## 2026-07-28 - Optimize Render Loop String Concatenation and Array methods
**Learning:** In vanilla JS render loops (e.g., `src/main.js` `renderMap`), regenerating large HTML string chunks for static objects (like grids of tiles/buildings) causes extreme CPU overhead and GC pressure. Caching these string chunks via a `WeakMap` keyed by the data object reduces frame time dramatically (e.g., ~430x speedup in isolated benchmarks). Additionally, replacing closure-based array iteration (e.g., `Array.prototype.some`) with standard `for` loops in hot path spatial checks (like `inAny`) yields measurable improvements by preventing repeated memory allocations.
**Action:** When working with vanilla JS templates in a high-frequency loop, memoize static string portions using a `WeakMap`. For tight loops dealing with spatial/collision lookups, default to standard `for` loops instead of high-order array methods.
