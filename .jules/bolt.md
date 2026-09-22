## 2026-06-04 - Optimize Building Lookup
**Learning:** Pre-computing a 2D grid array for spatial lookups (O(1)) is significantly faster (~6.4x) than using Array.prototype.find (O(N)) for fixed building positions in the game loop.
**Action:** Use a 2D array grid for spatial mapping of static entities instead of dynamic Array searches.

## 2024-05-18 - Optimize BFS Algorithm with Flat Coordinates
**Learning:** In hot path BFS grid traversal, allocating objects inside closures (e.g. `directions.forEach({x, y})`) and creating Map keys via string interpolation (e.g. `${x},${y}`) causes measurable GC pauses. Replacing these with flat directional arrays (`dirX`, `dirY`) and 1D integer indexing (`y * width + x`) doubles performance.
**Action:** Always prefer 1D integer keys and primitive flat arrays over object allocation and string interpolation in hot loops (like pathfinding).

## 2026-07-31 - Memoize Static HTML in Game Loop
**Learning:** Re-generating static HTML strings (like terrain grids, buildings, props) on every frame of a game render loop causes severe CPU and GC overhead. Memoizing these static chunks with a `WeakMap` keyed by the map object data drastically improves rendering performance (e.g. from ~250ms down to ~2ms per 10k renders) without causing memory leaks or state inconsistency, provided dynamic interactive elements (like warps with state-dependent classes) are excluded from the cache.
**Action:** Memoize large static DOM strings (tiles, props, structures) using `WeakMap` in vanilla JS game loops while preserving dynamic entity logic outside the cache.
