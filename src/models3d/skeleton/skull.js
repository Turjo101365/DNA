import * as THREE from 'three';

/** Cranium, face, jaw and hyoid (23 bones) */
export function addSkull(skeletonGroup, { boneMat, denseBoneMat, jointMat, registerBone }) {
  const skullGroup = new THREE.Group();
  skullGroup.position.set(0, 4.45, 0);

  // Neurocranium (Brain Vault: Frontal, Parietals, Temporals, Occipital, Sphenoid)
  const calvariaGeo = new THREE.SphereGeometry(0.9, 28, 24);
  calvariaGeo.scale(0.88, 1.08, 1.18);
  // Indent temples and occipital shelf
  const calvPos = calvariaGeo.attributes.position;
  for (let i = 0; i < calvPos.count; i++) {
    let x = calvPos.getX(i);
    let y = calvPos.getY(i);
    let z = calvPos.getZ(i);
    // Temporal fossae indentation
    if (Math.abs(x) > 0.5 && y > 0.1 && y < 0.8 && z > -0.2 && z < 0.5) {
      x *= 0.92;
    }
    // Foramen magnum flat base
    if (y < -0.6) {
      y *= 0.85;
    }
    calvPos.setXYZ(i, x, y, z);
  }
  calvariaGeo.computeVertexNormals();

  const calvariaMesh = new THREE.Mesh(calvariaGeo, denseBoneMat);
  registerBone(calvariaMesh, 'Cranium_Vault', new THREE.Vector3(0, 2.2, 0));
  skullGroup.add(calvariaMesh);

  // Facial Viscerocranium (Maxillae, Zygomatics, Nasal bridge, Orbits)
  const faceGroup = new THREE.Group();
  faceGroup.position.set(0, -0.32, 0.65);

  // Maxilla and Upper Dental Arch
  const maxillaGeo = new THREE.CylinderGeometry(0.38, 0.44, 0.45, 16, 1, false, 0, Math.PI);
  maxillaGeo.rotateY(Math.PI / 2);
  const maxillaMesh = new THREE.Mesh(maxillaGeo, denseBoneMat);
  maxillaMesh.position.set(0, -0.15, 0.28);
  faceGroup.add(maxillaMesh);

  // Bilateral Eye Orbits (Hollow cones)
  const orbitGeo = new THREE.ConeGeometry(0.24, 0.35, 16, 1, true);
  orbitGeo.rotateX(Math.PI / 2);
  const leftOrbit = new THREE.Mesh(orbitGeo, jointMat);
  leftOrbit.position.set(-0.32, 0.08, 0.38);
  faceGroup.add(leftOrbit);

  const rightOrbit = new THREE.Mesh(orbitGeo, jointMat);
  rightOrbit.position.set(0.32, 0.08, 0.38);
  faceGroup.add(rightOrbit);

  // Nasal Aperture (Piriform aperture)
  const nasalBridgeGeo = new THREE.BoxGeometry(0.14, 0.32, 0.22);
  const nasalBridge = new THREE.Mesh(nasalBridgeGeo, boneMat);
  nasalBridge.position.set(0, 0.04, 0.46);
  faceGroup.add(nasalBridge);

  // Zygomatic Arches (Cheekbones curving to temporal)
  const leftCheekCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.35, 0.0, 0.4),
    new THREE.Vector3(-0.75, -0.05, 0.2),
    new THREE.Vector3(-0.7, -0.08, -0.2)
  ]);
  const leftCheek = new THREE.Mesh(new THREE.TubeGeometry(leftCheekCurve, 12, 0.065, 8, false), denseBoneMat);
  faceGroup.add(leftCheek);

  const rightCheekCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.35, 0.0, 0.4),
    new THREE.Vector3(0.75, -0.05, 0.2),
    new THREE.Vector3(0.7, -0.08, -0.2)
  ]);
  const rightCheek = new THREE.Mesh(new THREE.TubeGeometry(rightCheekCurve, 12, 0.065, 8, false), denseBoneMat);
  faceGroup.add(rightCheek);

  registerBone(faceGroup, 'Facial_Bones', new THREE.Vector3(0, 1.6, 1.2));
  skullGroup.add(faceGroup);

  // Mandible (Lower Jawbone with coronoid process, condyles, and chin protuberance)
  const mandibleGroup = new THREE.Group();
  mandibleGroup.position.set(0, -0.85, 0.35);

  const jawCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.62, 0.38, -0.32), // Left TMJ condyle
    new THREE.Vector3(-0.68, 0.05, -0.15), // Left angle of jaw
    new THREE.Vector3(-0.48, -0.05, 0.32), // Left body
    new THREE.Vector3(0, -0.08, 0.48),    // Mental protuberance (Chin)
    new THREE.Vector3(0.48, -0.05, 0.32),  // Right body
    new THREE.Vector3(0.68, 0.05, -0.15),  // Right angle
    new THREE.Vector3(0.62, 0.38, -0.32)  // Right TMJ condyle
  ]);
  const jawMesh = new THREE.Mesh(new THREE.TubeGeometry(jawCurve, 28, 0.08, 10, false), denseBoneMat);
  mandibleGroup.add(jawMesh);

  registerBone(mandibleGroup, 'Mandible', new THREE.Vector3(0, 0.6, 1.6));
  skullGroup.add(mandibleGroup);

  // Hyoid Bone (Suspended in anterior neck)
  const hyoidCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-0.25, -1.2, 0.2),
    new THREE.Vector3(0, -1.25, 0.42),
    new THREE.Vector3(0.25, -1.2, 0.2)
  );
  const hyoidMesh = new THREE.Mesh(new THREE.TubeGeometry(hyoidCurve, 12, 0.035, 8, false), boneMat);
  registerBone(hyoidMesh, 'Hyoid_Bone', new THREE.Vector3(0, 0.2, 0.8));
  skullGroup.add(hyoidMesh);

  skeletonGroup.add(skullGroup);
}
