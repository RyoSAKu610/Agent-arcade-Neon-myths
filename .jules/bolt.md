## 2026-06-04 - Optimize Building Lookup
**Learning:** Pre-computing a 2D grid array for spatial lookups (O(1)) is significantly faster (~6.4x) than using Array.prototype.find (O(N)) for fixed building positions in the game loop.
**Action:** Use a 2D array grid for spatial mapping of static entities instead of dynamic Array searches.

## 2024-05-18 - Optimize BFS Algorithm with Flat Coordinates
**Learning:** In hot path BFS grid traversal, allocating objects inside closures (e.g. `directions.forEach({x, y})`) and creating Map keys via string interpolation (e.g. `${x},${y}`) causes measurable GC pauses. Replacing these with flat directional arrays (`dirX`, `dirY`) and 1D integer indexing (`y * width + x`) doubles performance.
**Action:** Always prefer 1D integer keys and primitive flat arrays over object allocation and string interpolation in hot loops (like pathfinding).

## 2024-06-12 - Optimize Game Static HTML Rendering Loop
**Learning:** Generating string representations of large map areas (grids, buildings, props) on every frame using array spread operators and `.map().join('')` leads to significant GC overhead and CPU usage in Node's V8 engine (~335ms for 10,000 runs). By memoizing the static elements in a `WeakMap` keyed to the `map` object, and replacing `.map().join()` with pre-allocated strings using standard `for` loops and `+=`, performance improves drastically (~50ms for 10,000 runs).
**Action:** When computing frequent deterministic HTML views like level backgrounds or static entity lists, cache the layout components individually in a reference-keyed store instead of re-generating the HTML each frame, and replace closure-heavy iteration with sequential loops.
