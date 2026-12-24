import * as THREE from 'three';

/** The four surfaces of the skeleton, new for every model so that each can be released on its own */
export function createBoneMaterials() {
  // Natural realistic cortical bone material with organic roughness and subtle warm subsurface glow
  const boneMat = new THREE.MeshStandardMaterial({
    color: 0xede8db,
    roughness: 0.42,
    metalness: 0.08,
    emissive: 0x221d15,
    emissiveIntensity: 0.2
  });

  // Dense cortical bone for long bone shafts and mandible
  const denseBoneMat = new THREE.MeshStandardMaterial({
    color: 0xf2eee3,
    roughness: 0.36,
    metalness: 0.1,
    emissive: 0x28231a,
    emissiveIntensity: 0.2
  });

  // Articular cartilage & intervertebral discs
  const cartilageMat = new THREE.MeshStandardMaterial({
    color: 0x93c5fd,
    roughness: 0.25,
    metalness: 0.2,
    transparent: true,
    opacity: 0.85,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.25
  });

  // Joint articulation caps & condyles
  const jointMat = new THREE.MeshStandardMaterial({
    color: 0xe5e5e5,
    roughness: 0.28,
    metalness: 0.15
  });

  return { boneMat, denseBoneMat, cartilageMat, jointMat };
}
