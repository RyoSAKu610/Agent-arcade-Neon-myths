## 2026-06-04 - Optimize Building Lookup
**Learning:** Pre-computing a 2D grid array for spatial lookups (O(1)) is significantly faster (~6.4x) than using Array.prototype.find (O(N)) for fixed building positions in the game loop.
**Action:** Use a 2D array grid for spatial mapping of static entities instead of dynamic Array searches.

## 2024-05-18 - Optimize BFS Algorithm with Flat Coordinates
**Learning:** In hot path BFS grid traversal, allocating objects inside closures (e.g. `directions.forEach({x, y})`) and creating Map keys via string interpolation (e.g. `${x},${y}`) causes measurable GC pauses. Replacing these with flat directional arrays (`dirX`, `dirY`) and 1D integer indexing (`y * width + x`) doubles performance.
**Action:** Always prefer 1D integer keys and primitive flat arrays over object allocation and string interpolation in hot loops (like pathfinding).

## 2024-08-25 - Optimize BFS Algorithm with Grid Caching
**Learning:** In hot path BFS grid traversal, repeatedly evaluating dynamic blocking logic `isBlocked(map, nx, ny)` incurs massive CPU cost across thousands of node checks. Using a `WeakMap` keyed by the static `map` object to cache a 1D `Uint8Array` grid of blocked states reduces pathing calculation times by nearly 75%. Combined with integer array structures (`Uint8Array`, `Int16Array`) instead of Sets and Maps for traversal tracking, this prevents garbage collection pauses without sacrificing readability.
**Action:** Always pre-compute and cache 2D array grids using `WeakMap` for O(1) static spatial lookup optimizations inside graph traversal loops.

## 2024-09-08 - Safe Pathfinding BFS Arrays
**Learning:** While static map grid caching `isBlocked` states in `WeakMap` can speed up pathfinding execution by ~75%, it introduces bugs by ignoring dynamic changes that temporarily block tiles (like NPCs or other interactive blocks). A safer optimization that still achieves significant speedup without regressions is replacing inner-loop `Map` and `Set` allocations with large, 1D flat pre-allocated typed arrays (e.g. `Uint8Array`, `Int16Array`). This still avoids closure allocations and string interpolation `key()` costs.
**Action:** When optimizing pathfinding algorithms, prioritize removing memory allocations (Maps, Sets, Objects) over logic caching (grid caches), which carries regression risks for interactive elements.
