import * as THREE from 'three';

/** The two hip bones */
export function addPelvis(skeletonGroup, { denseBoneMat, cartilageMat, jointMat, registerBone }) {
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
}
