## 2026-06-04 - Optimize Building Lookup
**Learning:** Pre-computing a 2D grid array for spatial lookups (O(1)) is significantly faster (~6.4x) than using Array.prototype.find (O(N)) for fixed building positions in the game loop.
**Action:** Use a 2D array grid for spatial mapping of static entities instead of dynamic Array searches.

## 2024-05-18 - Optimize BFS Algorithm with Flat Coordinates
**Learning:** In hot path BFS grid traversal, allocating objects inside closures (e.g. `directions.forEach({x, y})`) and creating Map keys via string interpolation (e.g. `${x},${y}`) causes measurable GC pauses. Replacing these with flat directional arrays (`dirX`, `dirY`) and 1D integer indexing (`y * width + x`) doubles performance.
**Action:** Always prefer 1D integer keys and primitive flat arrays over object allocation and string interpolation in hot loops (like pathfinding).

## 2026-06-05 - Optimize HTML Template Generation in Render Loop
**Learning:** In a vanilla JS high-frequency render loop, continuously stringifying identical static map components (`tileHtml`, `map.buildings`, `map.props`) utilizing array spreads, `.map`, and template literals incurs significant CPU time and garbage collection pauses. Memoizing static string components using a `WeakMap` keyed to the static map object reduces the overhead from O(N) interpolations and array allocations to a single O(1) string retrieval.
**Action:** Always memoize generating large static HTML strings in frequent game loop UI renders using `WeakMap` when the underlying data is immutable. Refactor away `.map()` and `...` spread operators in hot string concatenation paths in favor of traditional loops and `+=`.
