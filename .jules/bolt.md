## 2026-06-04 - Optimize Building Lookup
**Learning:** Pre-computing a 2D grid array for spatial lookups (O(1)) is significantly faster (~6.4x) than using Array.prototype.find (O(N)) for fixed building positions in the game loop.
**Action:** Use a 2D array grid for spatial mapping of static entities instead of dynamic Array searches.

## 2024-05-18 - Optimize BFS Algorithm with Flat Coordinates
**Learning:** In hot path BFS grid traversal, allocating objects inside closures (e.g. `directions.forEach({x, y})`) and creating Map keys via string interpolation (e.g. `${x},${y}`) causes measurable GC pauses. Replacing these with flat directional arrays (`dirX`, `dirY`) and 1D integer indexing (`y * width + x`) doubles performance.
**Action:** Always prefer 1D integer keys and primitive flat arrays over object allocation and string interpolation in hot loops (like pathfinding).

## 2024-05-20 - WeakMap Caching of HTML String Components
**Learning:** In a vanilla JS render loop using template literals, repeatedly re-generating strings for static arrays (e.g. `map.buildings.map(html).join("")`) incurs massive string allocation and garbage collection overhead. Caching these generated HTML blocks in a `WeakMap` by object reference drastically cuts CPU time.
**Action:** Use a `WeakMap` to memoize generated HTML strings of static collections within the game loop, making sure to avoid caching layers that include dynamic logic like conditional flags.
