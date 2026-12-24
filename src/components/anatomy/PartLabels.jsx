import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { layoutLabels } from '../../anatomy/labels';
import { partOf } from '../../anatomy/parts';

const TOP = 190; // below the header and the system selector
const BOTTOM = 60;
const WIDE = 1024; // from this width on, the panels on the left are always shown
const LEFT_PANELS = 410;

/**
 * The names of the parts beside the model, each with a line to its part.
 * drawRef.current(camera) moves them; the viewer calls it once per frame, without a React render.
 */
export function PartLabels({ anchors, drawRef, names, isLight, language }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const labels = [...root.querySelectorAll('span')];
    const lines = [...root.querySelectorAll('g')];
    const raycaster = new THREE.Raycaster();
    const spot = new THREE.Vector3();
    const chosen = anchors.map(() => 0);
    const inView = anchors.map(() => false);
    const meshes = [...new Set(anchors.flatMap(({ spots }) => spots.map(({ mesh }) => mesh)))];
    let widths = [];
    let turn = 0;
    let active = true;

    const measure = () => {
      if (active) widths = labels.map((label) => label.offsetWidth);
    };
    measure();
    document.fonts?.ready.then(measure);

    const project = ({ mesh, point }, camera, width, height) => {
      mesh.localToWorld(spot.copy(point)).project(camera);
      return { x: ((spot.x + 1) / 2) * width, y: ((1 - spot.y) / 2) * height };
    };

    // A spot counts when it is on the free part of the screen and its own part is the first thing there
    const canSee = (key, candidate, camera, width, height) => {
      const { x, y } = project(candidate, camera, width, height);
      if (x < 0 || x > width || y < TOP || y > height - BOTTOM) return false;
      raycaster.setFromCamera({ x: spot.x, y: spot.y }, camera);
      const first = raycaster.intersectObjects(meshes, false)[0];
      return Boolean(first) && partOf(first.object)?.key === key;
    };

    // One part per frame: keep its spot while it can be seen, else look for another one
    const updateSpot = (camera, width, height) => {
      const i = turn++ % anchors.length;
      const { key, spots } = anchors[i];
      for (let step = 0; step < spots.length; step++) {
        const index = (chosen[i] + step) % spots.length;
        if (canSee(key, spots[index], camera, width, height)) {
          chosen[i] = index;
          inView[i] = true;
          return;
        }
      }
      inView[i] = false;
    };

    drawRef.current = (camera) => {
      const width = root.clientWidth;
      const height = root.clientHeight;
      if (turn === 0) anchors.forEach(() => updateSpot(camera, width, height));
      else updateSpot(camera, width, height);

      let minX = width;
      let maxX = 0;
      const points = anchors.map(({ key, spots }, i) => {
        const projected = spots.map((candidate) => project(candidate, camera, width, height));
        for (const { x } of projected) {
          minX = Math.min(minX, x);
          maxX = Math.max(maxX, x);
        }
        return { key, ...projected[chosen[i]], width: widths[i] };
      });
      const placed = new Map(
        layoutLabels(points, {
          minX,
          maxX,
          left: width >= WIDE ? LEFT_PANELS : 8,
          right: width - 8,
          top: TOP,
          bottom: height - BOTTOM
        }).map((label) => [label.key, label])
      );

      anchors.forEach(({ key }, i) => {
        const { x, y, side, labelX, labelY } = placed.get(key);
        const left = side === 'left' ? labelX - widths[i] : labelX;
        labels[i].style.transform = `translate(${left}px, ${labelY}px) translateY(-50%)`;
        const [line, dot] = lines[i].children;
        line.setAttribute('d', `M${labelX} ${labelY}L${x} ${y}`);
        dot.setAttribute('cx', x);
        dot.setAttribute('cy', y);
        // A part that is behind the others right now keeps a faint name, without a line to the wrong place
        lines[i].style.visibility = inView[i] ? 'inherit' : 'hidden';
        labels[i].style.opacity = inView[i] ? 1 : 0.45;
      });
      root.style.visibility = 'visible';
    };

    return () => {
      active = false;
      drawRef.current = null;
    };
  }, [anchors, drawRef, names]);

  return (
    <div
      ref={rootRef}
      data-testid="part-labels"
      style={{ visibility: 'hidden' }}
      className="absolute inset-0 overflow-hidden pointer-events-none"
    >
      <svg className={`absolute inset-0 w-full h-full ${isLight ? 'text-cyan-700' : 'text-cyan-300'}`} aria-hidden="true">
        {anchors.map(({ key }) => (
          <g key={key}>
            <path stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
            <circle r="3" fill="currentColor" />
          </g>
        ))}
      </svg>
      {anchors.map(({ key }) => (
        <span
          key={key}
          className={`absolute left-0 top-0 whitespace-nowrap rounded-md border px-2 py-0.5 text-[11px] font-medium ${
            isLight ? 'bg-white/90 border-cyan-600/40 text-slate-800' : 'bg-slate-950/80 border-cyan-500/40 text-slate-100'
          } ${language === 'bn' ? 'font-bangla' : 'font-sans'}`}
        >
          {names[key] || key}
        </span>
      ))}
    </div>
  );
}
