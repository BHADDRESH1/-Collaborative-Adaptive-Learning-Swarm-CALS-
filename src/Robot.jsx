import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Cylinder, Sphere, Html } from '@react-three/drei';
import * as THREE from 'three';

const Wire = ({ start, end, color }) => {
    const points = [];
    const midHeight = 0.5;
    points.push(new THREE.Vector3(...start));
    points.push(new THREE.Vector3(start[0], start[1] + midHeight, start[2]));
    points.push(new THREE.Vector3(end[0], end[1] + midHeight, end[2]));
    points.push(new THREE.Vector3(...end));

    const curve = new THREE.CubicBezierCurve3(...points);

    return (
        <mesh>
            <tubeGeometry args={[curve, 20, 0.02, 8, false]} />
            <meshStandardMaterial color={color} />
        </mesh>
    );
};

// Increased distanceFactor to make labels visually smaller and less cluttering
const Annotation = ({ children, position, colorClass = "border-white" }) => {
    return (
        <Html position={position} distanceFactor={25} occlude>
            <div className="annotation">
                <div className={`annotation-label ${colorClass}`}>
                    {children}
                </div>
                <div className="annotation-connector" />
                <div className="annotation-dot" />
            </div>
        </Html>
    );
};

const Arduino = (props) => {
    return (
        <group {...props}>
            <Box args={[2.5, 0.1, 1.8]} position={[0, 0.05, 0]}>
                <meshStandardMaterial color="#006699" roughness={0.3} metalness={0.6} />
            </Box>
            <Box args={[0.5, 0.4, 0.5]} position={[-1.1, 0.3, -0.2]}>
                <meshStandardMaterial color="#C0C0C0" metalness={0.9} roughness={0.1} />
            </Box>
            <Box args={[0.6, 0.4, 0.5]} position={[-1, 0.3, 0.5]}>
                <meshStandardMaterial color="#111111" />
            </Box>
            <Box args={[1.2, 0.15, 0.4]} position={[0.2, 0.15, 0.2]}>
                <meshStandardMaterial color="#111111" />
            </Box>
            <Box args={[2.2, 0.2, 0.1]} position={[0, 0.2, -0.8]}>
                <meshStandardMaterial color="#111111" />
            </Box>
            <Box args={[2.2, 0.2, 0.1]} position={[0, 0.2, 0.8]}>
                <meshStandardMaterial color="#111111" />
            </Box>

            <Annotation position={[0, 1.0, 0]} colorClass="border-blue">
                Arduino UNO <span className="annotation-description">Controller</span>
            </Annotation>
        </group>
    );
};

const Wheel = ({ position }) => {
    const wheelRef = useRef();
    useFrame((state, delta) => {
        if (wheelRef.current) {
            wheelRef.current.rotation.x += delta * 2;
        }
    });

    return (
        <group position={position} ref={wheelRef}>
            <Cylinder args={[0.4, 0.4, 0.3, 32]} rotation={[0, 0, Math.PI / 2]}>
                <meshStandardMaterial color="#222222" />
            </Cylinder>
            <Cylinder args={[0.2, 0.2, 0.31, 16]} rotation={[0, 0, Math.PI / 2]}>
                <meshStandardMaterial color="#DDDDDD" />
            </Cylinder>
        </group>
    );
};

const UltrasonicSensor = (props) => {
    return (
        <group {...props}>
            <Box args={[1.5, 0.6, 0.1]} position={[0, 0.3, 0]}>
                <meshStandardMaterial color="#0066CC" />
            </Box>
            <Cylinder args={[0.25, 0.25, 0.3, 32]} rotation={[Math.PI / 2, 0, 0]} position={[-0.4, 0.3, 0.2]}>
                <meshStandardMaterial color="#C0C0C0" metalness={0.8} />
            </Cylinder>
            <Cylinder args={[0.25, 0.25, 0.3, 32]} rotation={[Math.PI / 2, 0, 0]} position={[0.4, 0.3, 0.2]}>
                <meshStandardMaterial color="#C0C0C0" metalness={0.8} />
            </Cylinder>

            <Annotation position={[0, 1.0, 0]} colorClass="border-green">
                HC-SR04 <span className="annotation-description">Ultrasonic Sensor</span>
            </Annotation>
        </group>
    );
};

const SoundSensor = (props) => {
    return (
        <group {...props}>
            <Box args={[1.0, 0.1, 0.4]} position={[0, 0.05, 0]}>
                <meshStandardMaterial color="#CC0000" />
            </Box>
            <Cylinder args={[0.15, 0.15, 0.2, 16]} position={[-0.3, 0.15, 0]}>
                <meshStandardMaterial color="#C0C0C0" />
            </Cylinder>

            <Annotation position={[0, 0.6, 0]} colorClass="border-yellow">
                Sound Sensor <span className="annotation-description">Mic Module</span>
            </Annotation>
        </group>
    );
};

const LED = (props) => {
    return (
        <group {...props}>
            <Sphere args={[0.15, 16, 16]} position={[0, 0.3, 0]}>
                <meshStandardMaterial color="red" emissive="red" emissiveIntensity={2} transparent opacity={0.9} />
            </Sphere>
            <Cylinder args={[0.02, 0.02, 0.3]} position={[-0.05, 0.15, 0]}>
                <meshStandardMaterial color="#C0C0C0" />
            </Cylinder>
            <Cylinder args={[0.02, 0.02, 0.3]} position={[0.05, 0.15, 0]}>
                <meshStandardMaterial color="#C0C0C0" />
            </Cylinder>

            <Annotation position={[0, 0.8, 0]} colorClass="border-red">
                LED <span className="annotation-description">Indicator</span>
            </Annotation>
        </group>
    )
}

export default function Robot() {
    const robotRef = useRef();

    return (
        <group ref={robotRef}>
            {/* Chassis */}
            <Box args={[3, 0.2, 4]} position={[0, 0.6, 0]}>
                <meshStandardMaterial color="#E0E0E0" />
            </Box>

            {/* Wheels */}
            <Wheel position={[-1.6, 0.4, 1.5]} />
            <Wheel position={[1.6, 0.4, 1.5]} />
            <Wheel position={[-1.6, 0.4, -1.5]} />
            <Wheel position={[1.6, 0.4, -1.5]} />

            {/* Label for Wheels */}
            <Annotation position={[1.6, 0.4, 1.5]} colorClass="border-white">
                DC Motor <span className="annotation-description">4x Wheels</span>
            </Annotation>

            {/* Arduino on top - Scaled x1.3 */}
            <Arduino position={[0, 0.7, -0.5]} scale={1.3} />

            {/* Ultrasonic Sensor Front - Scaled x1.4 */}
            <UltrasonicSensor position={[0, 0.75, 1.8]} rotation={[0, 0, 0]} scale={1.4} />

            {/* Sound Sensor Side - Scaled x1.4 */}
            <SoundSensor position={[1.2, 0.8, 0.8]} scale={1.4} />

            {/* LED - Scaled x1.4 */}
            <LED position={[-1.2, 0.75, 0.8]} scale={1.4} />

            {/* Wires - adjusted for new component heights */}
            <Wire start={[0, 1.2, 1.8]} end={[0, 0.8, -0.8]} color="green" />
            <Wire start={[1.2, 0.9, 0.8]} end={[0.5, 0.8, -0.8]} color="yellow" />
            <Wire start={[-1.2, 0.9, 0.8]} end={[-0.5, 0.8, -0.8]} color="red" />

        </group>
    );
}
