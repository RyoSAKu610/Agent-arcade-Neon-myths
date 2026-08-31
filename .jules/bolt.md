## 2026-06-04 - Optimize Building Lookup
**Learning:** Pre-computing a 2D grid array for spatial lookups (O(1)) is significantly faster (~6.4x) than using Array.prototype.find (O(N)) for fixed building positions in the game loop.
**Action:** Use a 2D array grid for spatial mapping of static entities instead of dynamic Array searches.

## 2024-05-18 - Optimize BFS Algorithm with Flat Coordinates
**Learning:** In hot path BFS grid traversal, allocating objects inside closures (e.g. `directions.forEach({x, y})`) and creating Map keys via string interpolation (e.g. `${x},${y}`) causes measurable GC pauses. Replacing these with flat directional arrays (`dirX`, `dirY`) and 1D integer indexing (`y * width + x`) doubles performance.
**Action:** Always prefer 1D integer keys and primitive flat arrays over object allocation and string interpolation in hot loops (like pathfinding).

## 2024-05-19 - Optimize `inAny` array iteration with for loop
**Learning:** In highly-frequently called functions like spatial collision checks (`inAny` used by `tileKind`), using `Array.prototype.some` with an inline arrow function closure allocates objects/closures each iteration, causing significant overhead (benchmarked ~2x slower).
**Action:** Replace `Array.prototype.some` and other iterator methods with standard `for` loops in hot rendering and spatial check paths to eliminate closure allocation and speed up execution.
