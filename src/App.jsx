import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, Environment, ContactShadows } from '@react-three/drei';
import Robot from './Robot';

export default function App() {
  return (
    <>
      <div className="overlay-header">
        <h1>Arduino-Based Ultrasonic & Sound Detection System</h1>
        <p>Engineering Project Visualization</p>
      </div>
      <Canvas shadows camera={{ position: [3, 3, 3], fov: 45 }}>
        <Suspense fallback={null}>
          <Environment preset="city" />
          <ambientLight intensity={0.2} />
          <spotLight
            position={[10, 15, 10]}
            angle={0.3}
            penumbra={1}
            intensity={2}
            castShadow
            shadow-bias={-0.0001}
          />
          <pointLight position={[-10, -5, -10]} intensity={0.5} color="#0044ff" />

          <group position={[0, -0.5, 0]}>
            <Robot />
            <ContactShadows position={[0, -0.01, 0]} opacity={0.7} scale={20} blur={2.5} far={4} color="black" />
          </group>

          <OrbitControls makeDefault autoRotate autoRotateSpeed={2} minPolarAngle={0} maxPolarAngle={Math.PI / 2} />
        </Suspense>
      </Canvas>
    </>
  );
}
