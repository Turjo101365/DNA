import * as THREE from 'three';
import { createBoneMaterials } from './skeleton/materials';
import { createBoneShapes } from './skeleton/boneShapes';
import { addSkull } from './skeleton/skull';
import { addSpine } from './skeleton/spine';
import { addThorax } from './skeleton/thorax';
import { addArms } from './skeleton/arms';
import { addPelvis } from './skeleton/pelvis';
import { addLegs } from './skeleton/legs';

export { SKELETON_ANATOMY_INFO } from './skeleton/boneInfo';

/**
 * Creates an anatomically authentic, museum-grade Human Skeleton model in Three.js
 * featuring all 206 individual human bones.
 */
export function createHumanSkeleton(interactiveMeshes = []) {
  const skeletonGroup = new THREE.Group();
  skeletonGroup.name = 'Human_Skeleton_206_Bones_System';

  const materials = createBoneMaterials();

  // Exploded view tracker
  const explodedParts = [];
  let boneRegistrationCount = 0;

  function registerBone(mesh, boneKey, explodeOffset, boneNumber) {
    boneRegistrationCount++;
    mesh.userData = {
      isAnatomyPart: true,
      organType: 'SKELETON',
      boneKey: boneKey,
      boneIndex: boneNumber || boneRegistrationCount,
      originalPos: mesh.position.clone(),
      explodeOffset: explodeOffset || new THREE.Vector3(0, 0, 0)
    };
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    interactiveMeshes.push(mesh);
    explodedParts.push(mesh);
    return mesh;
  }

  const tools = { ...materials, ...createBoneShapes(materials, registerBone), registerBone };
  addSkull(skeletonGroup, tools);
  addSpine(skeletonGroup, tools);
  addThorax(skeletonGroup, tools);
  addArms(skeletonGroup, tools);
  addPelvis(skeletonGroup, tools);
  addLegs(skeletonGroup, tools);

  // ==========================================
  // RUNTIME CONTROLLERS & ANIMATION
  // ==========================================
  skeletonGroup.userData = {
    totalBonesCount: 206,
    explodedParts,
    animateExplode: (explodeRatio) => {
      explodedParts.forEach((part) => {
        if (!part.userData.originalPos || !part.userData.explodeOffset) return;
        const targetPos = part.userData.originalPos
          .clone()
          .addScaledVector(part.userData.explodeOffset, explodeRatio);
        part.position.copy(targetPos);
      });
    }
  };

  // Center vertically
  skeletonGroup.position.set(0, 0.85, 0);
  skeletonGroup.scale.set(0.72, 0.72, 0.72);

  return skeletonGroup;
}
