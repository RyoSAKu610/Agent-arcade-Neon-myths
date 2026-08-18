## 2026-06-04 - Optimize Building Lookup
**Learning:** Pre-computing a 2D grid array for spatial lookups (O(1)) is significantly faster (~6.4x) than using Array.prototype.find (O(N)) for fixed building positions in the game loop.
**Action:** Use a 2D array grid for spatial mapping of static entities instead of dynamic Array searches.

## 2024-05-18 - Optimize BFS Algorithm with Flat Coordinates
**Learning:** In hot path BFS grid traversal, allocating objects inside closures (e.g. `directions.forEach({x, y})`) and creating Map keys via string interpolation (e.g. `${x},${y}`) causes measurable GC pauses. Replacing these with flat directional arrays (`dirX`, `dirY`) and 1D integer indexing (`y * width + x`) doubles performance.
**Action:** Always prefer 1D integer keys and primitive flat arrays over object allocation and string interpolation in hot loops (like pathfinding).

## 2024-05-18 - Optimize Map Static HTML Rendering
**Learning:** In the game loop rendering path, static large DOM nodes (like 2D terrain grids, buildings, and props) regenerate large strings using `.map().join()` on every frame, consuming significant CPU time and triggering frequent garbage collections. Memoizing these using a `WeakMap` avoids `O(Map Elements)` string allocations per frame while preventing memory leaks.
**Action:** When rendering UI frequently using vanilla JavaScript template literals, memoize large, static HTML string chunks with a `WeakMap` keyed by the data object. Ensure elements reliant on dynamic state flags (like interactive warps) are excluded from the static cache to prevent displaying stale UI.
