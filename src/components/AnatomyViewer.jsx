import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Info, Sparkles, Activity } from 'lucide-react';
import { createBeatingHeart } from '../models3d/heartModel';
import { createNeuralBrain } from '../models3d/brainModel';
import { createRespiratoryLungs } from '../models3d/lungsModel';
import { createVisceralOrgans } from '../models3d/visceralModel';
import { createProceduralDNA } from '../models3d/dnaModel';
import { findAnchors } from '../anatomy/labels';
import { partOf } from '../anatomy/parts';
import { TRANSLATIONS } from '../i18n/translations';
import { AnatomyCard } from './anatomy/AnatomyCard.jsx';
import { PartLabels } from './anatomy/PartLabels.jsx';

export default function AnatomyViewer({
  controls,
  activeOrgan = 'HEART',
  heartBpm = 72,
  brainWaveMode = 'Beta',
  lungBreathRate = 16,
  useGlbModel = true,
  theme = 'dark',
  language = 'en',
  onPick = null,
  showCard = true,
  showLabels = false
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  const [hoveredData, setHoveredData] = useState(null);

  // Where the labels of every system point at, and the function that moves them each frame
  const [anchors, setAnchors] = useState({});
  const drawLabelsRef = useRef(null);

  // The scene is built once, so its click handler reads the newest onPick from here
  const onPickRef = useRef(onPick);
  useEffect(() => {
    onPickRef.current = onPick;
  }, [onPick]);

  // References to dynamic model controllers and scene context
  const modelsRef = useRef({});
  const sceneContextRef = useRef({
    scene: null,
    ambientLight: null,
    keyLight: null,
    rimLight: null,
    fillLight: null
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050811, 0.022);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 16);

    // 2. Renderer Setup
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    // 3. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0x1a2639, 2.0);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x00d2ff, 3.8);
    keyLight.position.set(10, 15, 12);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff007f, 3.0);
    rimLight.position.set(-12, -10, -10);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x00ffaa, 2.4, 35);
    fillLight.position.set(0, 0, 10);
    scene.add(fillLight);

    sceneContextRef.current = {
      scene,
      ambientLight,
      keyLight,
      rimLight,
      fillLight
    };

    // 4. Ambient Floating Bio-particles
    const particleCount = 450;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 45;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 45;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 35;

      const isCyan = Math.random() > 0.45;
      particleColors[i * 3] = isCyan ? 0.0 : 1.0;
      particleColors[i * 3 + 1] = isCyan ? 0.85 : 0.2;
      particleColors[i * 3 + 2] = 1.0;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.14,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 5. Build Anatomical Model Groups
    const mainAnchorGroup = new THREE.Group();
    scene.add(mainAnchorGroup);

    const interactiveMeshes = [];

    // Instantiate all 3D vital organ systems
    const heartGroup = createBeatingHeart(interactiveMeshes);
    const brainGroup = createNeuralBrain(interactiveMeshes);
    const lungsGroup = createRespiratoryLungs(interactiveMeshes);
    const visceralGroup = createVisceralOrgans(interactiveMeshes);
    const proceduralDnaGroup = createProceduralDNA(interactiveMeshes);

    setAnchors(
      Object.fromEntries(
        ['HEART', 'BRAIN', 'LUNGS', 'VISCERAL', 'DNA'].map((organ) => [
          organ,
          findAnchors(interactiveMeshes.filter((mesh) => mesh.userData.organType === organ))
        ])
      )
    );

    mainAnchorGroup.add(heartGroup);
    mainAnchorGroup.add(brainGroup);
    mainAnchorGroup.add(lungsGroup);
    mainAnchorGroup.add(visceralGroup);
    mainAnchorGroup.add(proceduralDnaGroup);

    let loadedGlbMesh = null;
    const loader = new GLTFLoader();
    loader.load(
      '/models/dna.glb',
      (gltf) => {
        loadedGlbMesh = gltf.scene;
        loadedGlbMesh.name = 'GLB_DNA';
        loadedGlbMesh.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            if (child.name.includes('BasePair')) {
              const parts = child.name.split('_');
              child.userData = {
                isAnatomyPart: true,
                organType: 'DNA',
                baseType: parts[2] || 'A',
                pairIndex: parseInt(parts[1], 10) || 0
              };
              interactiveMeshes.push(child);
            }
          }
        });
        loadedGlbMesh.scale.x *= -1; // the file holds a left-handed helix; B-DNA is right-handed
        loadedGlbMesh.visible = false;
        mainAnchorGroup.add(loadedGlbMesh);
        if (useGlbModel) {
          const bases = [];
          loadedGlbMesh.traverse((child) => child.userData.organType === 'DNA' && bases.push(child));
          setAnchors((prev) => ({ ...prev, DNA: findAnchors(bases) }));
        }
      },
      undefined,
      (err) => console.warn('GLB load fallback to procedural:', err)
    );

    modelsRef.current = {
      HEART: heartGroup,
      BRAIN: brainGroup,
      LUNGS: lungsGroup,
      VISCERAL: visceralGroup,
      DNA: proceduralDnaGroup,
      GLB_DNA: () => loadedGlbMesh
    };

    // 6. Raycasting for Tooltip Inspector
    const raycaster = new THREE.Raycaster();
    const mouseVector = new THREE.Vector2();

    const partAt = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseVector.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseVector.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouseVector, camera);

      // Only raycast visible interactive meshes
      const visibleCandidates = interactiveMeshes.filter((m) => {
        let parent = m;
        while (parent && parent !== scene) {
          if (parent.visible === false) return false;
          parent = parent.parent;
        }
        return true;
      });

      const intersects = raycaster.intersectObjects(visibleCandidates, true);

      return intersects.length > 0 ? partOf(intersects[0].object) : null;
    };

    const handlePointerMoveRaycast = (e) => {
      const part = partAt(e);
      setHoveredData(part ? { ...part.info, clientX: e.clientX, clientY: e.clientY } : null);
    };

    // 7. Mouse/Touch Fallback Events
    let pressedAt = null;
    const onMouseDown = (e) => {
      pressedAt = { x: e.clientX, y: e.clientY };
      controls?.onPointerDown(e);
    };
    const onMouseMove = (e) => {
      controls?.onPointerMove(e);
      handlePointerMoveRaycast(e);
    };
    const onMouseUp = (e) => {
      controls?.onPointerUp(e);
      // A press that hardly moves is a click on a part; anything longer turns the model
      const isClick = pressedAt && Math.hypot(e.clientX - pressedAt.x, e.clientY - pressedAt.y) < 6;
      pressedAt = null;
      const part = isClick && onPickRef.current ? partAt(e) : null;
      if (part) onPickRef.current(part.key);
    };
    const onWheel = (e) => controls?.onWheel(e);

    canvas.addEventListener('pointerdown', onMouseDown);
    window.addEventListener('pointermove', onMouseMove);
    window.addEventListener('pointerup', onMouseUp);
    canvas.addEventListener('wheel', onWheel, { passive: false });

    // 8. Resize Handler
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    // 9. Animation Loop
    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Ambient particle floating
      particles.rotation.y = elapsed * 0.02;
      particles.rotation.x = Math.sin(elapsed * 0.015) * 0.04;

      // Smooth physics from gesture/mouse controls
      if (controls) {
        const state = controls.update(delta);

        mainAnchorGroup.rotation.x = state.rotation.x;
        mainAnchorGroup.rotation.y = state.rotation.y;
        mainAnchorGroup.rotation.z = state.rotation.z;

        mainAnchorGroup.scale.set(state.scale, state.scale, state.scale);
        mainAnchorGroup.position.set(state.position.x, state.position.y, state.position.z);

        // Organ-specific runtime simulations
        if (heartGroup.visible && heartGroup.userData.animateHeartbeat) {
          heartGroup.userData.animateHeartbeat(delta);
        }

        if (brainGroup.visible && brainGroup.userData.animateBrain) {
          brainGroup.userData.animateBrain(delta, elapsed);
        }

        if (lungsGroup.visible && lungsGroup.userData.animateBreathing) {
          lungsGroup.userData.animateBreathing(delta);
        }

        if (visceralGroup.visible && visceralGroup.userData.animateViscera) {
          visceralGroup.userData.animateViscera(delta, elapsed);
        }

        if (proceduralDnaGroup.visible && proceduralDnaGroup.userData.animateUnwind) {
          proceduralDnaGroup.userData.animateUnwind(state.unwindFactor);
        }
      }

      renderer.render(scene, camera);
      drawLabelsRef.current?.(camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('pointerdown', onMouseDown);
      window.removeEventListener('pointermove', onMouseMove);
      window.removeEventListener('pointerup', onMouseUp);
      canvas.removeEventListener('wheel', onWheel);

      renderer.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, []);

  // Update dynamic visibility and parameters when activeOrgan or props change
  useEffect(() => {
    const models = modelsRef.current;
    if (!models.HEART) return;

    // Toggle organ visibility
    models.HEART.visible = activeOrgan === 'HEART';
    models.BRAIN.visible = activeOrgan === 'BRAIN';
    models.LUNGS.visible = activeOrgan === 'LUNGS';
    models.VISCERAL.visible = activeOrgan === 'VISCERAL';

    const glbMesh = models.GLB_DNA ? models.GLB_DNA() : null;
    if (activeOrgan === 'DNA') {
      if (useGlbModel && glbMesh) {
        glbMesh.visible = true;
        models.DNA.visible = false;
      } else {
        models.DNA.visible = true;
        if (glbMesh) glbMesh.visible = false;
      }
    } else {
      models.DNA.visible = false;
      if (glbMesh) glbMesh.visible = false;
    }

    // Pass live physiological parameters
    if (models.HEART.userData.setBpm) {
      models.HEART.userData.setBpm(heartBpm);
    }
    if (models.BRAIN.userData.setWaveMode) {
      models.BRAIN.userData.setWaveMode(brainWaveMode);
    }
    if (models.LUNGS.userData.setBreathRate) {
      models.LUNGS.userData.setBreathRate(lungBreathRate);
    }
  }, [activeOrgan, heartBpm, brainWaveMode, lungBreathRate, useGlbModel]);

  // Adjust Three.js fog and scene lighting when theme changes
  useEffect(() => {
    const ctx = sceneContextRef.current;
    if (!ctx.scene) return;
    const isLight = theme === 'light';

    if (isLight) {
      if (ctx.scene.fog) {
        ctx.scene.fog.color.setHex(0xf1f5f9);
      }
      if (ctx.ambientLight) {
        ctx.ambientLight.color.setHex(0xffffff);
        ctx.ambientLight.intensity = 2.4;
      }
      if (ctx.keyLight) {
        ctx.keyLight.intensity = 4.2;
      }
      if (ctx.rimLight) {
        ctx.rimLight.intensity = 2.8;
      }
    } else {
      if (ctx.scene.fog) {
        ctx.scene.fog.color.setHex(0x050811);
      }
      if (ctx.ambientLight) {
        ctx.ambientLight.color.setHex(0x1a2639);
        ctx.ambientLight.intensity = 2.0;
      }
      if (ctx.keyLight) {
        ctx.keyLight.intensity = 3.8;
      }
      if (ctx.rimLight) {
        ctx.rimLight.intensity = 3.0;
      }
    }
  }, [theme]);

  const tViewer = TRANSLATIONS[language]?.viewer || TRANSLATIONS.en.viewer;
  const isLight = theme === 'light';

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden select-none cursor-grab active:cursor-grabbing"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />

      {showLabels && anchors[activeOrgan] && (
        <PartLabels
          key={activeOrgan}
          anchors={anchors[activeOrgan]}
          drawRef={drawLabelsRef}
          names={(TRANSLATIONS[language] || TRANSLATIONS.en).parts}
          isLight={isLight}
          language={language}
        />
      )}

      {/* Hover Anatomical Inspection Hologram Card */}
      {showCard && hoveredData && (
        <AnatomyCard hoveredData={hoveredData} isLight={isLight} tViewer={tViewer} />
      )}
    </div>
  );
}
