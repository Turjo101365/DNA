import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { findAnchors, layoutLabels } from '../labels';
import { PARTS, partOf } from '../parts';
import { TRANSLATIONS } from '../../i18n/translations';
import { createBeatingHeart } from '../../models3d/heartModel';
import { createNeuralBrain } from '../../models3d/brainModel';
import { createRespiratoryLungs } from '../../models3d/lungsModel';
import { createVisceralOrgans } from '../../models3d/visceralModel';
import { createProceduralDNA } from '../../models3d/dnaModel';

const MODELS = {
  HEART: createBeatingHeart,
  BRAIN: createNeuralBrain,
  LUNGS: createRespiratoryLungs,
  VISCERAL: createVisceralOrgans,
  DNA: createProceduralDNA
};

describe.each(Object.entries(MODELS))('the labels of %s', (organ, create) => {
  const meshes = [];
  create(meshes).updateMatrixWorld(true);
  const anchors = findAnchors(meshes);

  it('point once at every part', () => {
    expect(anchors.map((anchor) => anchor.key).sort()).toEqual(Object.keys(PARTS[organ]).sort());
  });

  it('point at the part they name', () => {
    for (const { key, spots } of anchors) {
      expect(spots.length).toBeGreaterThan(5);
      for (const { mesh, point } of spots) {
        expect(partOf(mesh).key).toBe(key);
        const box = new THREE.Box3().setFromObject(mesh).expandByScalar(0.05);
        expect(box.containsPoint(mesh.localToWorld(point.clone())), key).toBe(true);
      }
    }
  });

  it('have a name in both languages', () => {
    for (const { key } of anchors) {
      expect(TRANSLATIONS.en.parts[key]).toBeTruthy();
      expect(TRANSLATIONS.bn.parts[key]).toBeTruthy();
    }
  });
});

describe('layoutLabels', () => {
  const area = { minX: 440, maxX: 550, left: 8, right: 992, top: 150, bottom: 600, rowHeight: 26 };
  const points = Array.from({ length: 8 }, (_, i) => ({ key: `p${i}`, x: 450 + i * 12, y: 300, width: 90 }));

  it('never lets two labels overlap and keeps them in the area', () => {
    const labels = layoutLabels(points, area);
    expect(labels).toHaveLength(8);
    for (const side of ['left', 'right']) {
      const ys = labels.filter((label) => label.side === side).map((label) => label.labelY).sort((a, b) => a - b);
      expect(ys).toHaveLength(4);
      ys.slice(1).forEach((y, i) => expect(y - ys[i]).toBeGreaterThanOrEqual(26));
      expect(ys[0]).toBeGreaterThanOrEqual(150);
      expect(ys[3]).toBeLessThanOrEqual(600);
    }
  });

  it('moves labels up when the parts are at the lower edge', () => {
    const labels = layoutLabels(points.map((point) => ({ ...point, y: 900 })), area);
    expect(Math.max(...labels.map((label) => label.labelY))).toBe(600);
  });

  it('puts the labels beside the model, but never off a narrow screen', () => {
    const wide = layoutLabels(points, area);
    expect(wide.find((label) => label.side === 'left').labelX).toBe(420);
    expect(wide.find((label) => label.side === 'right').labelX).toBe(570);
    const narrow = layoutLabels(points, { ...area, minX: 10, maxX: 190, right: 192 });
    expect(narrow.find((label) => label.side === 'left').labelX).toBe(98);
    expect(narrow.find((label) => label.side === 'right').labelX).toBe(102);
  });

  it('has nothing to do without parts', () => {
    expect(layoutLabels([], area)).toEqual([]);
  });
});
