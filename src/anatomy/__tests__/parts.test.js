import { describe, expect, it } from 'vitest';
import { PARTS, partOf } from '../parts';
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

describe('parts of the models', () => {
  it.each(Object.keys(MODELS))('%s: every part is in the model and every mesh has a description', (organ) => {
    const meshes = [];
    MODELS[organ](meshes);
    const found = meshes.map(partOf);
    expect(found.every(Boolean)).toBe(true);
    expect([...new Set(found.map((p) => p.key))].sort()).toEqual(Object.keys(PARTS[organ]).sort());
  });

  it.each(['HEART', 'BRAIN', 'LUNGS'])('%s: leaves no visible piece without a description', (organ) => {
    const unknown = [];
    MODELS[organ]([]).traverse((child) => child.isMesh && !partOf(child) && unknown.push(child.geometry.type));
    expect(unknown).toEqual([]);
  });

  it('gives null for a mesh without a description', () => {
    expect(partOf({ userData: {} })).toBeNull();
    expect(partOf({ userData: { organType: 'HEART', boneKey: 'Elbow' } })).toBeNull();
    expect(partOf(null)).toBeNull();
  });
});
