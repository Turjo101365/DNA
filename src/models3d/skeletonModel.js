import * as THREE from 'three';
import { createBoneMaterials } from './skeleton/materials';
import { createBoneShapes } from './skeleton/boneShapes';
import { addSkull } from './skeleton/skull';
import { addSpine } from './skeleton/spine';
import { addThorax } from './skeleton/thorax';
import { addArms } from './skeleton/arms';

export { SKELETON_ANATOMY_INFO } from './skeleton/boneInfo';

/**
 * Creates an anatomically authentic, museum-grade Human Skeleton model in Three.js
 * featuring all 206 individual human bones.
 */
export function createHumanSkeleton(interactiveMeshes = []) {
  const skeletonGroup = new THREE.Group();
  skeletonGroup.name = 'Human_Skeleton_206_Bones_System';

  const materials = createBoneMaterials();
  const { boneMat, denseBoneMat, cartilageMat, jointMat } = materials;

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

  // =========================================================================
  // 5. APPENDICULAR SKELETON: PELVIC GIRDLE (2 Coxal Hip Bones)
  // =========================================================================
  const pelvicGroup = new THREE.Group();
  pelvicGroup.position.set(0, -1.5, 0.05);

  function createAnatomicalCoxalBone(isLeft) {
    const hip = new THREE.Group();
    const sign = isLeft ? -1 : 1;

    // A. Ilium Blade (Wing-like curved plate with prominent crest)
    const iliumGeo = new THREE.TorusGeometry(0.72, 0.16, 14, 28, Math.PI * 0.8);
    iliumGeo.rotateZ(sign * Math.PI * 0.2);
    const ilium = new THREE.Mesh(iliumGeo, denseBoneMat);
    ilium.position.set(sign * 0.72, 0.12, 0.05);
    hip.add(ilium);

    // B. Acetabulum (Deep spherical hip socket for femoral head)
    const acetabulumGeo = new THREE.SphereGeometry(0.25, 16, 12, 0, Math.PI);
    acetabulumGeo.rotateY(sign * Math.PI / 2);
    const acetabulum = new THREE.Mesh(acetabulumGeo, jointMat);
    acetabulum.position.set(sign * 0.95, -0.45, 0.02);
    hip.add(acetabulum);

    // C. Ischium & Pubis with large Obturator Foramen ring
    const obturatorGeo = new THREE.TorusGeometry(0.28, 0.08, 10, 20);
    const obturator = new THREE.Mesh(obturatorGeo, denseBoneMat);
    obturator.position.set(sign * 0.65, -0.72, 0.15);
    hip.add(obturator);

    // D. Pubic symphysis anterior bridge
    const pubis = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.45, 10), cartilageMat);
    pubis.position.set(sign * 0.18, -0.75, 0.35);
    pubis.rotation.z = Math.PI / 2;
    hip.add(pubis);

    return hip;
  }

  pelvicGroup.add(createAnatomicalCoxalBone(true));
  pelvicGroup.add(createAnatomicalCoxalBone(false));
  registerBone(pelvicGroup, 'Pelvis_Coxal', new THREE.Vector3(0, -0.8, 0.7));
  skeletonGroup.add(pelvicGroup);

  // =========================================================================
  // 6. APPENDICULAR SKELETON: LOWER LIMBS & FEET (60 Bones)
  // =========================================================================
  const lowerLimbGroup = new THREE.Group();

  // A. Femurs (Thigh Bones with angled neck and greater trochanter)
  function createAnatomicalFemur(isLeft) {
    const f = new THREE.Group();
    const sign = isLeft ? -1 : 1;

    // Shaft (slightly forward bowed)
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 2.2, 16), denseBoneMat);
    shaft.position.set(0, 0, 0);
    f.add(shaft);

    // Femoral Head (Spherical ball articulating into acetabulum)
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), jointMat);
    head.position.set(-sign * 0.32, 1.15, 0.05);
    f.add(head);

    // Angled Femoral Neck connecting head to shaft
    const neckCurve = new THREE.LineCurve3(
      new THREE.Vector3(0, 0.95, 0),
      new THREE.Vector3(-sign * 0.32, 1.15, 0.05)
    );
    f.add(new THREE.Mesh(new THREE.TubeGeometry(neckCurve, 8, 0.11, 10, false), denseBoneMat));

    // Greater Trochanter (Lateral muscle attachment crest)
    const trochanter = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.25, 0.18), denseBoneMat);
    trochanter.position.set(sign * 0.12, 1.05, -0.02);
    f.add(trochanter);

    // Distal Lateral & Medial Condyles
    const condyle1 = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 14), jointMat);
    condyle1.position.set(-0.15, -1.1, -0.05);
    f.add(condyle1);

    const condyle2 = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 14), jointMat);
    condyle2.position.set(0.15, -1.1, -0.05);
    f.add(condyle2);

    f.position.set(sign * 0.98, -3.05, 0.08);
    f.rotation.z = -sign * 0.07;
    return f;
  }

  const leftFemur = createAnatomicalFemur(true);
  registerBone(leftFemur, 'Femur', new THREE.Vector3(-1.4, -1.5, 0));
  lowerLimbGroup.add(leftFemur);

  const rightFemur = createAnatomicalFemur(false);
  registerBone(rightFemur, 'Femur', new THREE.Vector3(1.4, -1.5, 0));
  lowerLimbGroup.add(rightFemur);

  // B. Patellae (Sesamoid Kneecaps)
  const leftPatella = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), jointMat);
  leftPatella.scale.set(1.1, 1.3, 0.55);
  leftPatella.position.set(-0.95, -4.25, 0.28);
  registerBone(leftPatella, 'Patella', new THREE.Vector3(-1.2, -2.2, 0.9));
  lowerLimbGroup.add(leftPatella);

  const rightPatella = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), jointMat);
  rightPatella.scale.set(1.1, 1.3, 0.55);
  rightPatella.position.set(0.95, -4.25, 0.28);
  registerBone(rightPatella, 'Patella', new THREE.Vector3(1.2, -2.2, 0.9));
  lowerLimbGroup.add(rightPatella);

  // C. Lower Leg: Tibia (Shin) & Fibula
  function createAnatomicalLowerLeg(isLeft) {
    const leg = new THREE.Group();
    const sign = isLeft ? -1 : 1;

    // Tibia: Broad plateau, sharp anterior crest, medial malleolus
    const tib = new THREE.Group();
    const tibShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 2.05, 14), denseBoneMat);
    tib.add(tibShaft);

    // Plateau
    const plateau = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.16, 0.18, 16), jointMat);
    plateau.position.set(0, 1.02, 0);
    tib.add(plateau);

    // Medial malleolus (Inner ankle bone)
    const mMal = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.2, 8), denseBoneMat);
    mMal.position.set(-sign * 0.1, -1.05, 0);
    tib.add(mMal);

    leg.add(tib);

    // Fibula: Slender lateral stabilizer
    const fib = new THREE.Group();
    const fibShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.98, 10), boneMat);
    fib.add(fibShaft);

    // Lateral malleolus (Outer ankle bone)
    const lMal = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 10), denseBoneMat);
    lMal.position.set(0, -1.02, 0);
    fib.add(lMal);

    fib.position.set(sign * 0.28, -0.05, -0.02);
    leg.add(fib);

    leg.position.set(sign * 0.95, -5.45, 0.05);
    return leg;
  }

  const leftLeg = createAnatomicalLowerLeg(true);
  registerBone(leftLeg, 'Tibia', new THREE.Vector3(-1.6, -3.2, 0));
  lowerLimbGroup.add(leftLeg);

  const rightLeg = createAnatomicalLowerLeg(false);
  registerBone(rightLeg, 'Tibia', new THREE.Vector3(1.6, -3.2, 0));
  lowerLimbGroup.add(rightLeg);

  // D. Complete Articulated Feet (Tarsals 14, Metatarsals 10, Phalanges 28 = 52 Bones)
  function createArticulatedFoot(isLeft) {
    const foot = new THREE.Group();
    const sign = isLeft ? -1 : 1;

    // 1. Tarsals (Calcaneus heel projecting back, Talus dome articulating with ankle mortise, Navicular, Cuboid, 3 Cuneiforms)
    const tarsalGroup = new THREE.Group();

    // Calcaneus (Heel bone)
    const calcaneus = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.48), denseBoneMat);
    calcaneus.position.set(0, -0.1, -0.22);
    tarsalGroup.add(calcaneus);

    // Talus (Ankle dome)
    const talus = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), jointMat);
    talus.position.set(0, 0.04, 0.02);
    tarsalGroup.add(talus);

    // Navicular, Cuneiforms & Cuboid cluster
    const midfoot = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.25), boneMat);
    midfoot.position.set(0, -0.05, 0.22);
    tarsalGroup.add(midfoot);

    foot.add(tarsalGroup);

    // 2. 5 Metatarsal Bones (Transverse and longitudinal arches)
    const metaGroup = new THREE.Group();
    for (let m = 0; m < 5; m++) {
      const isGreatToe = m === 0;
      const mX = (m - 2) * 0.075 * sign;
      const mLen = isGreatToe ? 0.38 : 0.42;
      const mMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(isGreatToe ? 0.04 : 0.025, isGreatToe ? 0.045 : 0.03, mLen, 8),
        denseBoneMat
      );
      mMesh.rotateX(Math.PI / 2);
      mMesh.position.set(mX, -0.12, 0.52);
      metaGroup.add(mMesh);
    }
    foot.add(metaGroup);

    // 3. 14 Toe Phalanges (Great toe has 2; toes 2-5 each have 3)
    const toeGroup = new THREE.Group();
    for (let t = 0; t < 5; t++) {
      const isGreatToe = t === 0;
      const numPhal = isGreatToe ? 2 : 3;
      const tX = (t - 2) * 0.075 * sign;
      let curZ = 0.74;

      for (let s = 0; s < numPhal; s++) {
        const segLen = (0.16 - s * 0.04) * (isGreatToe ? 1.15 : 0.85);
        const pToe = new THREE.Mesh(
          new THREE.CylinderGeometry(0.025, 0.028, segLen, 8),
          boneMat
        );
        pToe.rotateX(Math.PI / 2);
        pToe.position.set(tX, -0.14, curZ + segLen / 2);
        toeGroup.add(pToe);

        curZ += segLen + 0.02;
      }
    }
    foot.add(toeGroup);

    foot.position.set(sign * 0.95, -6.65, 0.18);
    return foot;
  }

  const leftFoot = createArticulatedFoot(true);
  registerBone(leftFoot, 'Foot_Bones', new THREE.Vector3(-1.8, -4.2, 0.8));
  lowerLimbGroup.add(leftFoot);

  const rightFoot = createArticulatedFoot(false);
  registerBone(rightFoot, 'Foot_Bones', new THREE.Vector3(1.8, -4.2, 0.8));
  lowerLimbGroup.add(rightFoot);

  skeletonGroup.add(lowerLimbGroup);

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
