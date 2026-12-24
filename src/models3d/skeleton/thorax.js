import * as THREE from 'three';

/** Sternum and 24 ribs */
export function addThorax(skeletonGroup, { denseBoneMat, cartilageMat, registerBone }) {
  const thoraxGroup = new THREE.Group();

  // Sternum (Manubrium with jugular notch, Body with costal facets, Xiphoid tip)
  const sternumGroup = new THREE.Group();
  sternumGroup.position.set(0, 1.45, 1.12);

  // Manubrium
  const manubriumGeo = new THREE.BoxGeometry(0.55, 0.36, 0.12);
  const manubrium = new THREE.Mesh(manubriumGeo, denseBoneMat);
  manubrium.position.set(0, 0.72, 0);
  sternumGroup.add(manubrium);

  // Gladiolus (Sternal Body)
  const gladiolusGeo = new THREE.BoxGeometry(0.34, 1.15, 0.09);
  const gladiolus = new THREE.Mesh(gladiolusGeo, denseBoneMat);
  gladiolus.position.set(0, -0.05, 0);
  sternumGroup.add(gladiolus);

  // Xiphoid Process (Pointed cartilage tip)
  const xiphoidGeo = new THREE.ConeGeometry(0.1, 0.28, 6);
  xiphoidGeo.rotateX(Math.PI);
  const xiphoid = new THREE.Mesh(xiphoidGeo, cartilageMat);
  xiphoid.position.set(0, -0.72, 0);
  sternumGroup.add(xiphoid);

  registerBone(sternumGroup, 'Sternum', new THREE.Vector3(0, 0.4, 1.8));
  thoraxGroup.add(sternumGroup);

  // All 24 Individual Ribs (12 Pairs: True, False, Floating)
  const ribsGroup = new THREE.Group();

  for (let i = 0; i < 12; i++) {
    const y = 2.15 - i * 0.17;
    const isFloating = i >= 10; // Ribs 11 & 12

    // Curvature width and anteroposterior barrel chest depth
    const barrel = Math.sin((i / 11) * Math.PI);
    const span = 0.75 + barrel * 0.95;
    const depth = 0.7 + barrel * 0.45;
    const antY = y - (isFloating ? 0.05 : 0.22);
    const antZ = isFloating ? depth * 0.5 : 1.05;

    // Left Rib
    const leftRibCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(-0.22, y + 0.02, -0.1),  // Head at vertebra
      new THREE.Vector3(-span * 1.05, y + 0.05, depth * 0.2), // Angle & tubercle
      new THREE.Vector3(-span * 0.85, y - 0.15, depth * 0.85), // Costal groove
      new THREE.Vector3(-0.25, antY, antZ) // Anterior sternal end
    );
    const leftRib = new THREE.Mesh(
      new THREE.TubeGeometry(leftRibCurve, 20, 0.042, 8, false),
      denseBoneMat
    );
    ribsGroup.add(leftRib);

    // Right Rib
    const rightRibCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(0.22, y + 0.02, -0.1),
      new THREE.Vector3(span * 1.05, y + 0.05, depth * 0.2),
      new THREE.Vector3(span * 0.85, y - 0.15, depth * 0.85),
      new THREE.Vector3(0.25, antY, antZ)
    );
    const rightRib = new THREE.Mesh(
      new THREE.TubeGeometry(rightRibCurve, 20, 0.042, 8, false),
      denseBoneMat
    );
    ribsGroup.add(rightRib);

    // Costal Cartilage extensions connecting ribs 1-10 to sternum
    if (!isFloating) {
      const leftCartCurve = new THREE.LineCurve3(
        new THREE.Vector3(-0.25, antY, antZ),
        new THREE.Vector3(-0.16, 1.45 + (3 - i) * 0.14, 1.12)
      );
      ribsGroup.add(new THREE.Mesh(new THREE.TubeGeometry(leftCartCurve, 4, 0.038, 6, false), cartilageMat));

      const rightCartCurve = new THREE.LineCurve3(
        new THREE.Vector3(0.25, antY, antZ),
        new THREE.Vector3(0.16, 1.45 + (3 - i) * 0.14, 1.12)
      );
      ribsGroup.add(new THREE.Mesh(new THREE.TubeGeometry(rightCartCurve, 4, 0.038, 6, false), cartilageMat));
    }
  }

  registerBone(ribsGroup, 'Rib_Pair', new THREE.Vector3(0, 0, 1.4));
  thoraxGroup.add(ribsGroup);
  skeletonGroup.add(thoraxGroup);
}
