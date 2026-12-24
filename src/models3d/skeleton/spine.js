import * as THREE from 'three';

/** The vertebral column with sacrum and coccyx */
export function addSpine(skeletonGroup, { boneMat, denseBoneMat, createAnatomicalVertebra, registerBone }) {
  const spineGroup = new THREE.Group();

  // A. Cervical Spine: 7 Vertebrae (C1 Atlas, C2 Axis, C3-C7)
  const cervicalGroup = new THREE.Group();
  for (let i = 0; i < 7; i++) {
    const y = 3.45 - i * 0.16;
    const bodyScale = 0.75 + i * 0.03;
    const spinousLen = 0.22 + i * 0.03;
    const isC7 = i === 6; // Vertebra prominens
    const v = createAnatomicalVertebra(
      y,
      bodyScale,
      isC7 ? 0.38 : spinousLen,
      Math.PI * 0.65,
      0.32,
      'Cervical_Vertebra',
      new THREE.Vector3(0, 0.8, -0.4),
      denseBoneMat
    );
    cervicalGroup.add(v);
  }
  spineGroup.add(cervicalGroup);

  // B. Thoracic Spine: 12 Vertebrae (T1 to T12 with long overlapping spinous processes)
  const thoracicSpineGroup = new THREE.Group();
  for (let i = 0; i < 12; i++) {
    const y = 2.25 - i * 0.18;
    const bodyScale = 0.95 + i * 0.025;
    // Kyphotic natural backward thoracic curve
    const zCurve = -Math.sin((i / 11) * Math.PI) * 0.14;
    const v = createAnatomicalVertebra(
      y,
      bodyScale,
      0.42,
      Math.PI * 0.78, // Pointing sharply down and back
      0.45,
      'Thoracic_Vertebra',
      new THREE.Vector3(0, 0, -0.9),
      boneMat
    );
    v.position.z = zCurve;
    thoracicSpineGroup.add(v);
  }
  spineGroup.add(thoracicSpineGroup);

  // C. Lumbar Spine: 5 Massive Vertebrae (L1 to L5)
  const lumbarSpineGroup = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const y = -0.05 - i * 0.22;
    const bodyScale = 1.25 + i * 0.04;
    // Lordotic natural forward lumbar curve
    const zCurve = 0.05 + Math.sin((i / 4) * Math.PI) * 0.08;
    const v = createAnatomicalVertebra(
      y,
      bodyScale,
      0.35,
      Math.PI * 0.52, // Horizontal sturdy spinous process
      0.55,
      'Lumbar_Vertebra',
      new THREE.Vector3(0, -0.5, -0.7),
      denseBoneMat
    );
    v.position.z = zCurve;
    lumbarSpineGroup.add(v);
  }
  spineGroup.add(lumbarSpineGroup);

  // D. Sacrum (5 Fused) & Coccyx (4 Fused Tailbone)
  const sacrumCoccyxGroup = new THREE.Group();
  sacrumCoccyxGroup.position.set(0, -1.55, -0.05);

  // Sacrum triangular wedge with median sacral crest and sacral foramina
  const sacrumGeo = new THREE.ConeGeometry(0.58, 0.95, 14);
  sacrumGeo.rotateX(Math.PI * 1.05);
  sacrumGeo.scale(1.15, 1.0, 0.65);
  const sacrumMesh = new THREE.Mesh(sacrumGeo, denseBoneMat);
  sacrumCoccyxGroup.add(sacrumMesh);

  // Coccyx (Small curved tailbone apex)
  const coccyxGeo = new THREE.ConeGeometry(0.18, 0.38, 8);
  coccyxGeo.rotateX(Math.PI * 1.2);
  const coccyxMesh = new THREE.Mesh(coccyxGeo, boneMat);
  coccyxMesh.position.set(0, -0.58, -0.15);
  sacrumCoccyxGroup.add(coccyxMesh);

  registerBone(sacrumCoccyxGroup, 'Sacrum_Coccyx', new THREE.Vector3(0, -1.0, -0.5));
  spineGroup.add(sacrumCoccyxGroup);

  skeletonGroup.add(spineGroup);
}
