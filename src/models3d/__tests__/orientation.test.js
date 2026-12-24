import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { createBeatingHeart } from '../heartModel';
import { createRespiratoryLungs } from '../lungsModel';
import { createVisceralOrgans } from '../visceralModel';
import { createProceduralDNA } from '../dnaModel';

/** The middle of every part, as the viewer sees it: +x is to the right of the screen */
const centers = (create) => {
  const meshes = [];
  create(meshes).updateMatrixWorld(true);
  const boxes = {};
  for (const mesh of meshes) {
    (boxes[mesh.userData.boneKey] ??= new THREE.Box3()).union(new THREE.Box3().setFromObject(mesh));
  }
  return Object.fromEntries(Object.entries(boxes).map(([key, box]) => [key, box.getCenter(new THREE.Vector3())]));
};

describe('orientation, seen from the front', () => {
  it('has the left side of the heart on the right of the screen', () => {
    const c = centers(createBeatingHeart);
    expect(c.Left_Ventricle.x).toBeGreaterThan(c.Right_Ventricle.x);
    expect(c.Left_Atrium.x).toBeGreaterThan(c.Right_Atrium.x);
    expect(c.Vena_Cava.x).toBeLessThan(c.Aorta_Arch.x);
  });

  it('has the left lung on the right of the screen', () => {
    const c = centers(createRespiratoryLungs);
    expect(c.Left_Lung.x).toBeGreaterThan(0);
    expect(c.Right_Lung.x).toBeLessThan(0);
  });

  it('has the liver on the left and the stomach on the right of the screen, and the right kidney lower', () => {
    const c = centers(createVisceralOrgans);
    expect(c.Liver.x).toBeLessThan(0);
    expect(c.Gallbladder.x).toBeLessThan(0);
    expect(c.Stomach.x).toBeGreaterThan(0);
    expect(c.Left_Kidney.x).toBeGreaterThan(0);
    expect(c.Right_Kidney.x).toBeLessThan(0);
    expect(c.Right_Kidney.y).toBeLessThan(c.Left_Kidney.y);
  });

  it('winds the DNA as a right-handed helix', () => {
    const dna = createProceduralDNA();
    dna.userData.animateUnwind(0);
    const [a, b] = dna.userData.rungs.map((rung) => rung.node1.position);
    const turn = a.z * b.x - a.x * b.z; // counterclockwise around the axis when positive
    expect(Math.sign(turn)).toBe(Math.sign(b.y - a.y));
  });
});
