import * as THREE from 'three';
import { partOf } from './parts';

const SPOTS = 14;

/**
 * Up to 14 points spread over the surface of every part: [{ key, spots: [{ mesh, point }] }].
 * The points are in the space of their mesh, so they follow beating, breathing and turning.
 */
export const findAnchors = (meshes) => {
  const byPart = new Map();
  for (const mesh of meshes) {
    const key = partOf(mesh)?.key;
    if (key) byPart.set(key, [...(byPart.get(key) || []), mesh]);
  }

  return [...byPart].map(([key, parts]) => ({
    key,
    spots: Array.from({ length: SPOTS }, (_, i) => {
      const mesh = parts[Math.floor((i * parts.length) / SPOTS)];
      const positions = mesh.geometry.getAttribute('position');
      // Golden-ratio steps reach all sides of the shape, whatever the order of its vertices
      const vertex = Math.floor(((i * 0.618034 + 0.31) % 1) * positions.count);
      return { mesh, point: new THREE.Vector3().fromBufferAttribute(positions, vertex) };
    })
  }));
};

/** Moves the labels of one side apart so that none overlaps, inside top..bottom */
const stack = (items, { top, bottom, rowHeight }) => {
  const rows = [...items].sort((a, b) => a.y - b.y).map((item) => ({ ...item, labelY: item.y }));
  let limit = top;
  for (const row of rows) {
    row.labelY = Math.max(row.labelY, limit);
    limit = row.labelY + rowHeight;
  }
  limit = bottom;
  for (const row of rows.reverse()) {
    row.labelY = Math.min(row.labelY, limit);
    limit = row.labelY - rowHeight;
  }
  return rows;
};

/**
 * Places the labels in two columns beside the model.
 * points: [{ key, x, y, width }] in pixels, with the width of the label.
 * minX and maxX are the edges of the model; the labels stay between left and right.
 * Returns [{ key, x, y, side, labelX, labelY }]; labelX is the end of the label next to the model.
 */
export const layoutLabels = (points, { minX, maxX, left, right, top, bottom, rowHeight = 26, gap = 20 }) => {
  if (points.length === 0) return [];

  // Half of the labels on each side, so that neither column gets crowded
  const byX = [...points].sort((a, b) => a.x - b.x);
  const half = Math.ceil(byX.length / 2);

  return [
    ['left', byX.slice(0, half)],
    ['right', byX.slice(half)]
  ].flatMap(([side, items]) => {
    const widest = Math.max(0, ...items.map((item) => item.width));
    const labelX =
      side === 'left' ? Math.max(minX - gap, left + widest) : Math.min(maxX + gap, right - widest);
    return stack(items, { top, bottom, rowHeight }).map(({ key, x, y, labelY }) => ({ key, x, y, side, labelX, labelY }));
  });
};
