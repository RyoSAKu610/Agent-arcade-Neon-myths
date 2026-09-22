## 2026-06-04 - Optimize Building Lookup
**Learning:** Pre-computing a 2D grid array for spatial lookups (O(1)) is significantly faster (~6.4x) than using Array.prototype.find (O(N)) for fixed building positions in the game loop.
**Action:** Use a 2D array grid for spatial mapping of static entities instead of dynamic Array searches.

## 2024-05-18 - Optimize BFS Algorithm with Flat Coordinates
**Learning:** In hot path BFS grid traversal, allocating objects inside closures (e.g. `directions.forEach({x, y})`) and creating Map keys via string interpolation (e.g. `${x},${y}`) causes measurable GC pauses. Replacing these with flat directional arrays (`dirX`, `dirY`) and 1D integer indexing (`y * width + x`) doubles performance.
**Action:** Always prefer 1D integer keys and primitive flat arrays over object allocation and string interpolation in hot loops (like pathfinding).

## 2024-05-18 - Avoid `.map().join("")` in Hot Path Templates
**Learning:** Using array iteration `.map().join("")` inside the game render loop causes significant garbage collection overhead and frame drops because it constantly allocates new arrays and string segments. Replacing it with a `WeakMap` cached object and `for` loop concatenation provides a ~1200x speedup for static HTML sections.
**Action:** Always memoize static HTML chunks generated from read-only data arrays (like map tiles and buildings) using a `WeakMap` keyed by the data object, while correctly separating dynamic elements (like `warps` that rely on live state flags).
