import * as THREE from 'three';

/** Shapes that several parts of the body use: long bones and vertebrae */
export function createBoneShapes({ boneMat, denseBoneMat, cartilageMat, jointMat }, registerBone) {
  // Anatomical long bone generator (bulbous condyle heads + curved diaphysis)
  function createAnatomicalLongBone(length, rShaft, rHeadProximal, rHeadDistal, mat = boneMat) {
    const group = new THREE.Group();

    // Shaft (slightly tapered and curved)
    const shaftGeo = new THREE.CylinderGeometry(rShaft * 0.9, rShaft * 1.05, length * 0.72, 16);
    const shaft = new THREE.Mesh(shaftGeo, mat);
    group.add(shaft);

    // Proximal head (spherical condyles/trochanters)
    const pHeadGeo = new THREE.SphereGeometry(rHeadProximal, 16, 14);
    pHeadGeo.scale(1.0, 1.15, 0.9);
    const pHead = new THREE.Mesh(pHeadGeo, denseBoneMat);
    pHead.position.set(0, length * 0.38, 0);
    group.add(pHead);

    // Distal condyles (two rounded knuckles)
    const dCondyle1 = new THREE.Mesh(new THREE.SphereGeometry(rHeadDistal * 0.75, 12, 12), jointMat);
    dCondyle1.position.set(-rHeadDistal * 0.45, -length * 0.38, 0);
    group.add(dCondyle1);

    const dCondyle2 = new THREE.Mesh(new THREE.SphereGeometry(rHeadDistal * 0.75, 12, 12), jointMat);
    dCondyle2.position.set(rHeadDistal * 0.45, -length * 0.38, 0);
    group.add(dCondyle2);

    return group;
  }

  // Anatomical vertebra generator (body + pedicles + spinous process + transverse processes)
  function createAnatomicalVertebra(y, bodyScale, spinousLength, spinousAngle, transverseSpan, boneKey, explodeVec, mat = boneMat) {
    const vGroup = new THREE.Group();
    vGroup.position.set(0, y, 0);

    // 1. Vertebral Body (Anterior weight-bearing cylinder with concave waist)
    const bodyGeo = new THREE.CylinderGeometry(0.24 * bodyScale, 0.26 * bodyScale, 0.16 * bodyScale, 16);
    const body = new THREE.Mesh(bodyGeo, mat);
    body.position.set(0, 0, 0.12 * bodyScale);
    vGroup.add(body);

    // 2. Intervertebral Disc
    const discGeo = new THREE.CylinderGeometry(0.25 * bodyScale, 0.25 * bodyScale, 0.05 * bodyScale, 16);
    const disc = new THREE.Mesh(discGeo, cartilageMat);
    disc.position.set(0, -0.09 * bodyScale, 0.12 * bodyScale);
    vGroup.add(disc);

    // 3. Posterior Spinous Process (The visible spine knobs on your back)
    const spinousGeo = new THREE.ConeGeometry(0.08 * bodyScale, spinousLength * bodyScale, 8);
    spinousGeo.rotateX(spinousAngle);
    const spinous = new THREE.Mesh(spinousGeo, mat);
    spinous.position.set(0, -0.02 * bodyScale, -0.22 * bodyScale);
    vGroup.add(spinous);

    // 4. Bilateral Transverse Processes (Lateral wings where ribs attach)
    const leftTpCurve = new THREE.LineCurve3(
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-transverseSpan * bodyScale, 0.02 * bodyScale, -0.1 * bodyScale)
    );
    const rightTpCurve = new THREE.LineCurve3(
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(transverseSpan * bodyScale, 0.02 * bodyScale, -0.1 * bodyScale)
    );
    const tpGeo = new THREE.TubeGeometry(leftTpCurve, 4, 0.05 * bodyScale, 6, false);
    const leftTp = new THREE.Mesh(tpGeo, mat);
    vGroup.add(leftTp);

    const rightTp = new THREE.Mesh(new THREE.TubeGeometry(rightTpCurve, 4, 0.05 * bodyScale, 6, false), mat);
    vGroup.add(rightTp);

    registerBone(vGroup, boneKey, explodeVec);
    return vGroup;
  }

  return { createAnatomicalLongBone, createAnatomicalVertebra };
}
