const MAP_SCENES = {
  central_plaza: {
    id: "central_plaza",
    size: { w: 100, h: 100 },
    tiles: {
      base: "grass",
      water: Array.from({ length: 50 }, (_, i) => ({ x: i, y: i, w: 1, h: 1 })),
      gardens: Array.from({ length: 50 }, (_, i) => ({ x: i+1, y: i+1, w: 1, h: 1 })),
      plaza: Array.from({ length: 50 }, (_, i) => ({ x: i+2, y: i+2, w: 1, h: 1 })),
      roads: Array.from({ length: 50 }, (_, i) => ({ x: i+3, y: i+3, w: 1, h: 1 }))
    },
    buildings: Array.from({ length: 20 }, (_, i) => ({ kind: "block", label: `Bldg ${i}`, x: i, y: i, w: 2, h: 2, color: "blue" })),
    props: Array.from({ length: 100 }, (_, i) => ({ kind: "sign", label: `Prop ${i}`, x: i, y: i, color: "red" }))
  }
};

const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  "\"": "&quot;",
  "'": "&#39;"
})[ch]);
const classToken = (value, fallback = "default") => String(value || fallback).replace(/[^a-z0-9_-]/gi, "").toLowerCase() || fallback;

const terrainRectHtml = (kind, rect) => (
  `<div class="terrain tile-${kind}" style="--x:${rect.x};--y:${rect.y};--w:${rect.w};--h:${rect.h}"></div>`
);

const buildingHtml = (building) => {
  const kind = classToken(building.kind, "block");
  return `
    <div class="building building-${kind}" data-label="${esc(building.label)}" style="--x:${building.x};--y:${building.y};--w:${building.w};--h:${building.h};--color:${building.color}">
      <span class="building-label">${esc(building.label)}</span>
    </div>
  `;
};

const propHtml = (prop) => {
  const kind = classToken(prop.kind, "sign");
  return `
    <div class="prop prop-${kind}" data-label="${esc(prop.label)}" style="--x:${prop.x};--y:${prop.y};--color:${prop.color}">
      <span>${esc(prop.label)}</span>
    </div>
  `;
};

// Original
const originalRender = (map) => {
  const tileHtml = [
    terrainRectHtml(map.tiles.base || "grass", { x: 0, y: 0, w: map.size.w, h: map.size.h }),
    ...map.tiles.water.map((rect) => terrainRectHtml("water", rect)),
    ...map.tiles.gardens.map((rect) => terrainRectHtml("garden", rect)),
    ...map.tiles.plaza.map((rect) => terrainRectHtml("plaza", rect)),
    ...map.tiles.roads.map((rect) => terrainRectHtml("road", rect))
  ].join("");
  const bldgHtml = map.buildings.map(buildingHtml).join("");
  const propsHtml = map.props.map(propHtml).join("");
  return { tileHtml, bldgHtml, propsHtml };
};

// Optimized
const staticMapCache = new WeakMap();
const optimizedRender = (map) => {
  let cached = staticMapCache.get(map);
  if (!cached) {
    let tiles = terrainRectHtml(map.tiles?.base || "grass", { x: 0, y: 0, w: map.size.w, h: map.size.h });

    const water = map.tiles?.water || [];
    for (let i = 0; i < water.length; i++) tiles += terrainRectHtml("water", water[i]);

    const gardens = map.tiles?.gardens || [];
    for (let i = 0; i < gardens.length; i++) tiles += terrainRectHtml("garden", gardens[i]);

    const plaza = map.tiles?.plaza || [];
    for (let i = 0; i < plaza.length; i++) tiles += terrainRectHtml("plaza", plaza[i]);

    const roads = map.tiles?.roads || [];
    for (let i = 0; i < roads.length; i++) tiles += terrainRectHtml("road", roads[i]);

    let buildings = "";
    const bldgs = map.buildings || [];
    for (let i = 0; i < bldgs.length; i++) buildings += buildingHtml(bldgs[i]);

    let props = "";
    const mapProps = map.props || [];
    for (let i = 0; i < mapProps.length; i++) props += propHtml(mapProps[i]);

    cached = { tiles, buildings, props };
    staticMapCache.set(map, cached);
  }
  return cached;
};

const map = MAP_SCENES.central_plaza;

console.time('Original');
for (let i = 0; i < 10000; i++) {
  originalRender(map);
}
console.timeEnd('Original');

console.time('Optimized');
for (let i = 0; i < 10000; i++) {
  optimizedRender(map);
}
console.timeEnd('Optimized');
