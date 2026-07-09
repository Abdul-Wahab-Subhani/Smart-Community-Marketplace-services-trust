import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PresentationControls } from '@react-three/drei';

// A lightweight, optimized cluster of low-poly shapes representing the
// marketplace's "network of local services" — no textures or HDR
// environment maps are loaded, keeping this hero cheap to render.
const HubCore = () => {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.15;
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[1.05, 0.16, 16, 64]} />
      <meshStandardMaterial color="#E2A63B" flatShading roughness={0.35} metalness={0.15} />
    </mesh>
  );
};

const NodeShape = ({ position, color, geometry = 'icosahedron', scale = 0.42, floatSpeed = 1.4 }) => (
  <Float speed={floatSpeed} rotationIntensity={0.6} floatIntensity={1.1}>
    <mesh position={position} scale={scale}>
      {geometry === 'icosahedron' && <icosahedronGeometry args={[1, 0]} />}
      {geometry === 'octahedron' && <octahedronGeometry args={[1, 0]} />}
      {geometry === 'box' && <boxGeometry args={[1.2, 1.2, 1.2]} />}
      {geometry === 'capsule' && <capsuleGeometry args={[0.5, 1, 4, 8]} />}
      <meshStandardMaterial color={color} flatShading roughness={0.4} metalness={0.1} />
    </mesh>
  </Float>
);

const Scene = () => (
  <>
    <ambientLight intensity={0.65} />
    <directionalLight position={[4, 5, 5]} intensity={1.1} />
    <directionalLight position={[-4, -2, -3]} intensity={0.35} color="#1F7A4D" />
    <HubCore />
    <NodeShape position={[-2.1, 0.9, 0.4]} color="#1F7A4D" geometry="icosahedron" floatSpeed={1.2} />
    <NodeShape position={[2.2, -0.6, -0.3]} color="#C1652F" geometry="octahedron" floatSpeed={1.6} />
    <NodeShape position={[1.6, 1.4, 0.6]} color="#166339" geometry="box" scale={0.32} floatSpeed={1.9} />
    <NodeShape position={[-1.7, -1.3, 0.2]} color="#E2A63B" geometry="capsule" scale={0.34} floatSpeed={1.3} />
  </>
);

const Hero3D = () => {
  return (
    <div className="w-full h-full min-h-[320px]" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <PresentationControls
            global={false}
            rotation={[0, 0, 0]}
            polar={[-0.25, 0.25]}
            azimuth={[-0.4, 0.4]}
            config={{ mass: 2, tension: 170, friction: 26 }}
          >
            <Scene />
          </PresentationControls>
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Hero3D;
