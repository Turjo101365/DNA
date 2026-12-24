// Comprehensive anatomical metadata for 206 human bones
export const SKELETON_ANATOMY_INFO = {
  // Axial Skeleton - Cranium & Face
  Cranium_Vault: {
    name: 'Neurocranium (Frontal, Parietal, Occipital, Temporal)',
    latin: 'Calvaria & Neurocranium',
    system: 'Axial Skeleton (Cranial)',
    bonesInGroup: 8,
    function: 'Encloses, cushions, and protects the cerebral hemispheres, cerebellum, and brainstem; anchors neck and facial muscles.',
    fact: 'The human cranium bones are interlocked by fibrous immovable joints called cranial sutures (coronal, sagittal, lambdoid).',
    color: '#e7e3d8'
  },
  Facial_Bones: {
    name: 'Facial Viscerocranium (Zygomatic, Maxillae, Nasal)',
    latin: 'Viscerocranium (Maxilla, Zygomaticum, Nasale)',
    system: 'Axial Skeleton (Facial)',
    bonesInGroup: 14,
    function: 'Houses optical sensory orbits, nasal olfactory airway, and dental maxillary arches for mastication and speech articulation.',
    fact: 'The zygomatic arch (cheekbone) protects the temporalis tendon and defines individual facial contours.',
    color: '#ded8cc'
  },
  Mandible: {
    name: 'Mandible (Lower Jawbone)',
    latin: 'Mandibula',
    system: 'Axial Skeleton (Facial)',
    bonesInGroup: 1,
    function: 'Forms the mobile temporomandibular joint (TMJ); supports lower dentition and anchors muscles of mastication.',
    fact: 'The strongest and only freely movable bone of the adult human skull, exerting over 70 kg of bite force.',
    color: '#f0ece2'
  },
  Hyoid_Bone: {
    name: 'Hyoid Bone (Lingual Anchor)',
    latin: 'Os hyoideum',
    system: 'Axial Skeleton (Cervical)',
    bonesInGroup: 1,
    function: 'Suspends the larynx and acts as a movable base for the tongue, crucial for deglutition (swallowing) and phonation.',
    fact: 'The only bone in the entire human skeleton that does not articulate directly with any other bone, suspended by stylohyoid ligaments.',
    color: '#cbd5e1'
  },

  // Axial Skeleton - Vertebral Column (26 bones)
  Cervical_Vertebra: {
    name: 'Cervical Spine Vertebrae (C1 Atlas to C7 Prominens)',
    latin: 'Vertebrae cervicales (C1-C7)',
    system: 'Axial Skeleton (Spine)',
    bonesInGroup: 7,
    function: 'Provides neck mobility (nodding, rotation) while protecting the cervical spinal cord and vertebral arteries.',
    fact: 'C1 (Atlas) has no vertebral body and pivots upon the odontoid dens peg of C2 (Axis).',
    color: '#38bdf8'
  },
  Thoracic_Vertebra: {
    name: 'Thoracic Spine Vertebrae (T1 to T12)',
    latin: 'Vertebrae thoracicae (T1-T12)',
    system: 'Axial Skeleton (Spine)',
    bonesInGroup: 12,
    function: 'Articulates directly with the 12 pairs of ribs via costal demifacets to stabilize the thoracic cage.',
    fact: 'Has long, downward-sloping spinous processes that overlap like roof shingles to prevent hyperextension.',
    color: '#0ea5e9'
  },
  Lumbar_Vertebra: {
    name: 'Lumbar Spine Vertebrae (L1 to L5)',
    latin: 'Vertebrae lumbales (L1-L5)',
    system: 'Axial Skeleton (Spine)',
    bonesInGroup: 5,
    function: 'Bears greatest upper body weight and dynamic axial loading during bipedal standing, walking, and heavy lifting.',
    fact: 'Possesses large kidney-shaped vertebral bodies; the L5-S1 disc is the most common site of lumbar disc herniation.',
    color: '#0284c7'
  },
  Sacrum_Coccyx: {
    name: 'Sacrum (5 Fused) & Coccyx (4 Fused Tailbone)',
    latin: 'Os sacrum et Os coccygis',
    system: 'Axial Skeleton (Pelvic Anchor)',
    bonesInGroup: 2,
    function: 'Transfers vertical spinal forces outward into the iliac bones of the pelvis; anchors pelvic diaphragm musculature.',
    fact: 'The triangular sacrum contains 4 pairs of anterior and posterior sacral foramina for sacral nerve roots.',
    color: '#94a3b8'
  },

  // Axial Skeleton - Thoracic Cage (25 bones)
  Sternum: {
    name: 'Sternum (Manubrium, Body, Xiphoid Process)',
    latin: 'Sternum (Manubrium, Corpus, Processus xiphoideus)',
    system: 'Axial Skeleton (Thorax)',
    bonesInGroup: 1,
    function: 'Anterior anchor for true ribs via costal cartilages; shields the pericardium, myocardium, and ascending aorta.',
    fact: 'The manubriosternal junction forms the Angle of Louis (sternal angle), an essential landmark for counting ribs in cardiology.',
    color: '#f8fafc'
  },
  Rib_Pair: {
    name: 'Costal Ribs (12 Bilateral Pairs = 24 Ribs)',
    latin: 'Costae (Costae verae, spuriae et fluctuantes)',
    system: 'Axial Skeleton (Thorax)',
    bonesInGroup: 24,
    function: 'Protects vital cardiopulmonary organs and expands dynamically during inspiration via intercostal muscle action.',
    fact: 'Ribs 1-7 are true ribs, 8-10 are false ribs sharing cartilage, and 11-12 are floating ribs with unattached anterior tips.',
    color: '#e2e8f0'
  },

  // Appendicular Skeleton - Upper Extremities (64 bones)
  Clavicle: {
    name: 'Clavicle (Collarbone, Left & Right)',
    latin: 'Clavicula sinistra et dextra',
    system: 'Appendicular Skeleton (Pectoral)',
    bonesInGroup: 2,
    function: 'Strut maintaining the scapula and upper limb away from the thoracic wall for maximum arm range of motion.',
    fact: 'The first bone in the human embryo to begin ossification (around the 5th week) and the last to finish (around age 25).',
    color: '#e7e3d8'
  },
  Scapula: {
    name: 'Scapula (Shoulder Blade with Acromion & Spine)',
    latin: 'Scapula (Spina scapulae, Acromion, Processus coracoideus)',
    system: 'Appendicular Skeleton (Pectoral)',
    bonesInGroup: 2,
    function: 'Provides shallow glenoid cavity for multi-axial glenohumeral articulation and anchors 17 shoulder/arm muscles.',
    fact: 'Glides over the thoracic cage on a bed of loose connective tissue without any direct bony joint to the spine.',
    color: '#d6d3d1'
  },
  Humerus: {
    name: 'Humerus (Upper Arm Bone, Bilateral)',
    latin: 'Humerus (Caput, Tubercula, Trochlea, Capitulum)',
    system: 'Appendicular Skeleton (Upper Limb)',
    bonesInGroup: 2,
    function: 'Connects shoulder girdle to forearm elbow; transmits lifting, pushing, and overhead rotational torque.',
    fact: 'The radial spiral groove houses the radial nerve; midshaft fractures can result in temporary wrist drop.',
    color: '#f5f5f4'
  },
  Radius: {
    name: 'Radius (Lateral Forearm Bone, Bilateral)',
    latin: 'Radius (Caput, Tuberositas, Processus styloideus)',
    system: 'Appendicular Skeleton (Upper Limb)',
    bonesInGroup: 2,
    function: 'Pivots smoothly around the stationary ulna to allow pronation and supination of the hand.',
    fact: 'Distal radius fracture (Colles fracture) is the single most common bone fracture in adults over 50.',
    color: '#e5e5e5'
  },
  Ulna: {
    name: 'Ulna (Medial Forearm Bone with Olecranon Elbow)',
    latin: 'Ulna (Olecranon, Incisura trochlearis)',
    system: 'Appendicular Skeleton (Upper Limb)',
    bonesInGroup: 2,
    function: 'Forms the stable hinge joint of the elbow with the humeral trochlea, preventing hyperextension.',
    fact: 'The olecranon process forms the subcutaneous point of the elbow and anchors the triceps brachii tendon.',
    color: '#e0e0e0'
  },
  Carpal_Bones: {
    name: 'Carpal Wrist Bones (16 Bones: 8 Per Hand)',
    latin: 'Ossa carpi (Scaphoideum, Lunatum, Triquetrum, Pisiforme, Trapezium, Trapezoideum, Capitatum, Hamatum)',
    system: 'Appendicular Skeleton (Hand)',
    bonesInGroup: 16,
    function: 'Provides multi-directional wrist flexion, extension, radial/ulnar deviation, and arch for carpal tunnel tendons.',
    fact: 'The scaphoid bone receives retrograde blood supply; fractures can result in avascular necrosis if untreated.',
    color: '#06b6d4'
  },
  Metacarpal_Bones: {
    name: 'Metacarpal Bones (10 Bones: I through V per Hand)',
    latin: 'Ossa metacarpi (I, II, III, IV, V)',
    system: 'Appendicular Skeleton (Hand)',
    bonesInGroup: 10,
    function: 'Forms palm framework; Metacarpal I (thumb) has a saddle joint allowing true opposition against all fingers.',
    fact: 'The human opposable thumb saddle carpometacarpal joint was a fundamental evolutionary leap for precision tool use.',
    color: '#22d3ee'
  },
  Phalanges_Hand: {
    name: 'Hand Phalanges (28 Bones: Proximal, Middle, Distal)',
    latin: 'Phalanges digitorum manus (Proximalis, Media, Distalis)',
    system: 'Appendicular Skeleton (Hand)',
    bonesInGroup: 28,
    function: 'Facilitates high-precision pinch grip, power grasp, and tactile finger manipulation.',
    fact: 'The thumb has only 2 phalanges (proximal and distal), while fingers 2-5 each have 3 distinct phalanges.',
    color: '#67e8f9'
  },

  // Appendicular Skeleton - Lower Extremities (62 bones)
  Pelvis_Coxal: {
    name: 'Pelvic Girdle (Bilateral Coxal: Ilium, Ischium, Pubis)',
    latin: 'Os coxae (Os ilii, Os ischii, Os pubis)',
    system: 'Appendicular Skeleton (Pelvis)',
    bonesInGroup: 2,
    function: 'Supports visceral organs, transfers trunk weight to lower limbs, and provides deep acetabulum hip sockets.',
    fact: 'The female pelvis has a wider subpubic angle (>90°) and broader pelvic inlet adapted for childbirth.',
    color: '#e2e8f0'
  },
  Femur: {
    name: 'Femur (Thigh Bone, Bilateral)',
    latin: 'Os femoris (Caput, Collum, Trochanteres, Condyli)',
    system: 'Appendicular Skeleton (Lower Limb)',
    bonesInGroup: 2,
    function: 'Longest, strongest, and heaviest bone in the body; withstands axial forces exceeding 1,000 kg during jumping.',
    fact: 'The femoral head sits at a 125° angle of inclination to the shaft, maximizing bipedal gait leverage.',
    color: '#f8fafc'
  },
  Patella: {
    name: 'Patella (Kneecap Sesamoid, Bilateral)',
    latin: 'Patella (Facies articularis)',
    system: 'Appendicular Skeleton (Lower Limb)',
    bonesInGroup: 2,
    function: 'Increases quadriceps extensor mechanical leverage by 30% and protects the knee joint capsule from anterior impact.',
    fact: 'The largest sesamoid bone in the human body, developing completely within the quadriceps tendon.',
    color: '#4ade80'
  },
  Tibia: {
    name: 'Tibia (Shinbone, Weight-Bearing, Bilateral)',
    latin: 'Tibia (Condyli, Tuberositas, Malleolus medialis)',
    system: 'Appendicular Skeleton (Lower Limb)',
    bonesInGroup: 2,
    function: 'Bears 90% of body weight between knee plateau and talus ankle mortise.',
    fact: 'The anterior tibial border is completely subcutaneous along the shin with no muscular cushioning.',
    color: '#e2e8f0'
  },
  Fibula: {
    name: 'Fibula (Calf Stabilizer Bone, Bilateral)',
    latin: 'Fibula (Caput, Malleolus lateralis)',
    system: 'Appendicular Skeleton (Lower Limb)',
    bonesInGroup: 2,
    function: 'Does not bear axial weight; anchors leg muscles and forms the lateral malleolus stabilizing the ankle mortise.',
    fact: 'Because it is non-weight bearing, mid-shaft fibula segments are frequently harvested for vascularized bone graft reconstruction.',
    color: '#cbd5e1'
  },
  Tarsal_Bones: {
    name: 'Tarsal Ankle Bones (14 Bones: 7 Per Foot)',
    latin: 'Ossa tarsi (Calcaneus, Talus, Naviculare, Cuneiformia 1-3, Cuboideum)',
    system: 'Appendicular Skeleton (Foot)',
    bonesInGroup: 14,
    function: 'Transmits ground reaction forces through the heel calcaneus and talus dome during bipedal heel-strike.',
    fact: 'The calcaneus (heel bone) is the largest foot bone and anchors the powerful Achilles tendon (tendo calcaneus).',
    color: '#10b981'
  },
  Metatarsal_Bones: {
    name: 'Metatarsal Bones (10 Bones: I through V per Foot)',
    latin: 'Ossa metatarsi (I, II, III, IV, V)',
    system: 'Appendicular Skeleton (Foot)',
    bonesInGroup: 10,
    function: 'Forms transverse and longitudinal shock-absorbing arches of the human foot.',
    fact: 'Metatarsal I (big toe) bears double the load of the other metatarsals during push-off propulsion.',
    color: '#34d399'
  },
  Phalanges_Foot: {
    name: 'Foot Toe Phalanges (28 Bones: Proximal, Middle, Distal)',
    latin: 'Phalanges digitorum pedis (Hallux & Toes 2-5)',
    system: 'Appendicular Skeleton (Foot)',
    bonesInGroup: 28,
    function: 'Provides ground gripping, dynamic balance stabilization, and propulsion during terminal gait cycle.',
    fact: 'Like the thumb, the great toe (hallux) has only 2 phalanges, whereas toes 2-5 have 3 phalanges.',
    color: '#6ee7b7'
  }
};
