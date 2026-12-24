import { HEART_ANATOMY_INFO } from '../models3d/heartModel';
import { BRAIN_ANATOMY_INFO } from '../models3d/brainModel';
import { LUNGS_ANATOMY_INFO } from '../models3d/lungsModel';
import { VISCERAL_ANATOMY_INFO } from '../models3d/visceralModel';
import { DNA_ANATOMY_INFO } from '../models3d/dnaModel';

/** What is known about every part you can point at, by system */
export const PARTS = {
  HEART: HEART_ANATOMY_INFO,
  BRAIN: BRAIN_ANATOMY_INFO,
  LUNGS: LUNGS_ANATOMY_INFO,
  VISCERAL: VISCERAL_ANATOMY_INFO,
  DNA: DNA_ANATOMY_INFO
};

/** The part that a mesh of a 3D model belongs to: { key, info }, or null for a mesh without a description */
export const partOf = (mesh) => {
  const { organType, boneKey, baseType } = mesh?.userData || {};
  const key = boneKey || baseType;
  const info = PARTS[organType]?.[key];
  return info ? { key, info } : null;
};
