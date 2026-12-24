import * as THREE from 'three';

/** Shoulder girdle, arms and hands (64 bones) */
export function addArms(skeletonGroup, { boneMat, denseBoneMat, jointMat, createAnatomicalLongBone, registerBone }) {
  const upperLimbGroup = new THREE.Group();

  // A. Clavicles (Bilateral S-shaped Struts)
  const clavicleGroup = new THREE.Group();
  const leftClavCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.16, 2.38, 1.08), // Sternal end
    new THREE.Vector3(-0.85, 2.45, 0.85), // Convex anterior curve
    new THREE.Vector3(-1.65, 2.35, 0.35)  // Acromial end
  ]);
  const leftClav = new THREE.Mesh(new THREE.TubeGeometry(leftClavCurve, 16, 0.062, 8, false), denseBoneMat);
  clavicleGroup.add(leftClav);

  const rightClavCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.16, 2.38, 1.08),
    new THREE.Vector3(0.85, 2.45, 0.85),
    new THREE.Vector3(1.65, 2.35, 0.35)
  ]);
  const rightClav = new THREE.Mesh(new THREE.TubeGeometry(rightClavCurve, 16, 0.062, 8, false), denseBoneMat);
  clavicleGroup.add(rightClav);

  registerBone(clavicleGroup, 'Clavicle', new THREE.Vector3(0, 0.8, 0.8));
  upperLimbGroup.add(clavicleGroup);

  // B. Scapulae (Shoulder Blades with Spine, Acromion & Coracoid)
  const scapulaGroup = new THREE.Group();

  function createAnatomicalScapula(isLeft) {
    const s = new THREE.Group();
    const sign = isLeft ? -1 : 1;

    // Triangular body plate
    const scaGeo = new THREE.BufferGeometry();
    const scaVertices = new Float32Array([
      0, 0.65, 0,
      sign * 0.75, -0.45, 0.05,
      sign * -0.25, -0.55, -0.05
    ]);
    scaGeo.setAttribute('position', new THREE.BufferAttribute(scaVertices, 3));
    scaGeo.computeVertexNormals();
    s.add(new THREE.Mesh(scaGeo, denseBoneMat));

    // Elevated Spine of Scapula running horizontally across posterior surface
    const spineCurve = new THREE.LineCurve3(
      new THREE.Vector3(sign * -0.2, 0.35, -0.05),
      new THREE.Vector3(sign * 0.68, 0.58, 0.15)
    );
    s.add(new THREE.Mesh(new THREE.TubeGeometry(spineCurve, 8, 0.05, 6, false), denseBoneMat));

    // Acromion Process tip
    const acromion = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.25), jointMat);
    acromion.position.set(sign * 0.7, 0.62, 0.25);
    s.add(acromion);

    // Coracoid Process hook anteriorly
    const coracoidCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(sign * 0.45, 0.5, 0.0),
      new THREE.Vector3(sign * 0.55, 0.65, 0.2),
      new THREE.Vector3(sign * 0.35, 0.55, 0.35)
    );
    s.add(new THREE.Mesh(new THREE.TubeGeometry(coracoidCurve, 8, 0.045, 6, false), denseBoneMat));

    s.position.set(sign * 1.15, 1.85, -0.38);
    s.rotation.y = sign * 0.25;
    return s;
  }

  scapulaGroup.add(createAnatomicalScapula(true));
  scapulaGroup.add(createAnatomicalScapula(false));
  registerBone(scapulaGroup, 'Scapula', new THREE.Vector3(0, 0, -1.2));
  upperLimbGroup.add(scapulaGroup);

  // C. Upper Limbs: Humerus (Bilateral)
  const leftHumerus = createAnatomicalLongBone(1.75, 0.105, 0.22, 0.18, denseBoneMat);
  leftHumerus.position.set(-1.82, 1.35, 0.1);
  leftHumerus.rotation.z = 0.08;
  registerBone(leftHumerus, 'Humerus', new THREE.Vector3(-1.6, 0.5, 0));
  upperLimbGroup.add(leftHumerus);

  const rightHumerus = createAnatomicalLongBone(1.75, 0.105, 0.22, 0.18, denseBoneMat);
  rightHumerus.position.set(1.82, 1.35, 0.1);
  rightHumerus.rotation.z = -0.08;
  registerBone(rightHumerus, 'Humerus', new THREE.Vector3(1.6, 0.5, 0));
  upperLimbGroup.add(rightHumerus);

  // D. Forearms: Radius & Ulna (Bilateral)
  const leftRadius = createAnatomicalLongBone(1.5, 0.075, 0.12, 0.14, boneMat);
  leftRadius.position.set(-2.02, -0.35, 0.12);
  registerBone(leftRadius, 'Radius', new THREE.Vector3(-2.2, -0.4, 0.2));
  upperLimbGroup.add(leftRadius);

  const leftUlna = createAnatomicalLongBone(1.55, 0.08, 0.16, 0.11, denseBoneMat);
  leftUlna.position.set(-1.85, -0.35, 0.02);
  registerBone(leftUlna, 'Ulna', new THREE.Vector3(-2.0, -0.4, -0.2));
  upperLimbGroup.add(leftUlna);

  const rightRadius = createAnatomicalLongBone(1.5, 0.075, 0.12, 0.14, boneMat);
  rightRadius.position.set(2.02, -0.35, 0.12);
  registerBone(rightRadius, 'Radius', new THREE.Vector3(2.2, -0.4, 0.2));
  upperLimbGroup.add(rightRadius);

  const rightUlna = createAnatomicalLongBone(1.55, 0.08, 0.16, 0.11, denseBoneMat);
  rightUlna.position.set(1.85, -0.35, 0.02);
  registerBone(rightUlna, 'Ulna', new THREE.Vector3(2.0, -0.4, -0.2));
  upperLimbGroup.add(rightUlna);

  // E. Complete Articulated Hands (Carpals 16, Metacarpals 10, Phalanges 28 = 54 Bones)
  function createArticulatedHand(isLeft) {
    const hand = new THREE.Group();
    const sign = isLeft ? -1 : 1;

    // 1. 8 Carpal Bones in 2 rows
    const carpalGroup = new THREE.Group();
    for (let c = 0; c < 8; c++) {
      const row = c < 4 ? 0 : 1;
      const col = c % 4;
      const cMesh = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.045, 0),
        jointMat
      );
      cMesh.position.set((col - 1.5) * 0.08, -row * 0.07, (Math.random() - 0.5) * 0.03);
      carpalGroup.add(cMesh);
    }
    hand.add(carpalGroup);

    // 2. 5 Metacarpals (Fan-like spread)
    const metaGroup = new THREE.Group();
    for (let m = 0; m < 5; m++) {
      const angle = (m - 2) * 0.12;
      const length = m === 0 ? 0.32 : 0.42; // Thumb metacarpal is shorter
      const mBone = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.03, length, 8),
        denseBoneMat
      );
      mBone.position.set((m - 2) * 0.075, -0.3, 0);
      mBone.rotation.z = -angle * sign;
      metaGroup.add(mBone);
    }
    hand.add(metaGroup);

    // 3. 14 Hand Phalanges (Thumb has 2; Fingers 2-5 each have 3)
    const phalanxGroup = new THREE.Group();
    for (let f = 0; f < 5; f++) {
      const isThumb = f === 0;
      const numSegments = isThumb ? 2 : 3;
      const baseX = (f - 2) * 0.078;
      let curY = -0.52;

      for (let s = 0; s < numSegments; s++) {
        const segLen = (0.24 - s * 0.05) * (isThumb ? 0.85 : 1.0);
        const pMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(0.02, 0.024, segLen, 8),
          boneMat
        );
        pMesh.position.set(baseX, curY - segLen / 2, 0);
        phalanxGroup.add(pMesh);

        // Interphalangeal joint bead
        const jMesh = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), jointMat);
        jMesh.position.set(baseX, curY, 0);
        phalanxGroup.add(jMesh);

        curY -= segLen + 0.02;
      }
    }
    hand.add(phalanxGroup);

    hand.position.set(sign * 1.95, -1.35, 0.08);
    return hand;
  }

  const leftHand = createArticulatedHand(true);
  registerBone(leftHand, 'Hand_Bones', new THREE.Vector3(-2.8, -1.2, 0));
  upperLimbGroup.add(leftHand);

  const rightHand = createArticulatedHand(false);
  registerBone(rightHand, 'Hand_Bones', new THREE.Vector3(2.8, -1.2, 0));
  upperLimbGroup.add(rightHand);

  skeletonGroup.add(upperLimbGroup);
}
