## 2026-06-04 - Optimize Building Lookup
**Learning:** Pre-computing a 2D grid array for spatial lookups (O(1)) is significantly faster (~6.4x) than using Array.prototype.find (O(N)) for fixed building positions in the game loop.
**Action:** Use a 2D array grid for spatial mapping of static entities instead of dynamic Array searches.

## 2024-05-18 - Optimize BFS Algorithm with Flat Coordinates
**Learning:** In hot path BFS grid traversal, allocating objects inside closures (e.g. `directions.forEach({x, y})`) and creating Map keys via string interpolation (e.g. `${x},${y}`) causes measurable GC pauses. Replacing these with flat directional arrays (`dirX`, `dirY`) and 1D integer indexing (`y * width + x`) doubles performance.
**Action:** Always prefer 1D integer keys and primitive flat arrays over object allocation and string interpolation in hot loops (like pathfinding).
## 2024-05-19 - WeakMap Caching for Static HTML Chunks
**Learning:** In vanilla JS applications re-rendering UI frequently, computing and concatenating massive HTML string templates on every frame (especially using `.map().join()` for static elements like tiles and buildings) causes massive CPU spikes and Garbage Collection pauses (~460ms vs ~6ms).
**Action:** When working in high-frequency vanilla JS render loops, memoize large, static HTML string chunks using a `WeakMap` keyed by the data object. Exclude dynamic interactive elements (like gates dependent on game state) from the cache. Use sequential `for` loops and string concatenation (`+=`) within the cache generation function to eliminate intermediate array allocations.
