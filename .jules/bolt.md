## 2026-06-04 - Optimize Building Lookup
**Learning:** Pre-computing a 2D grid array for spatial lookups (O(1)) is significantly faster (~6.4x) than using Array.prototype.find (O(N)) for fixed building positions in the game loop.
**Action:** Use a 2D array grid for spatial mapping of static entities instead of dynamic Array searches.

## 2024-05-18 - Optimize BFS Algorithm with Flat Coordinates
**Learning:** In hot path BFS grid traversal, allocating objects inside closures (e.g. `directions.forEach({x, y})`) and creating Map keys via string interpolation (e.g. `${x},${y}`) causes measurable GC pauses. Replacing these with flat directional arrays (`dirX`, `dirY`) and 1D integer indexing (`y * width + x`) doubles performance.
**Action:** Always prefer 1D integer keys and primitive flat arrays over object allocation and string interpolation in hot loops (like pathfinding).
## 2024-08-01 - Memoize Static HTML Literals in Render Loop
**Learning:** Generating massive string templates (like iterating over map tiles, buildings, and props) inside a high-frequency `requestAnimationFrame` or `setInterval` game loop causes severe CPU usage and Garbage Collection pressure.
**Action:** When a chunk of UI is derived entirely from static or mostly-static objects, wrap the string generation logic in a lazy-evaluated `WeakMap` keyed by the data object reference to convert an O(N) string generation pipeline into an O(1) object property read.
