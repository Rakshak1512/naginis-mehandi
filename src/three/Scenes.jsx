import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/* Animated 3D Mandala for Hero */
export function HeroMandala({ mouse }) {
  const groupRef = useRef();
  const particlesRef = useRef();

  const goldColor = new THREE.Color('#C9A84C');
  const wineColor  = new THREE.Color('#722F37');

  // Build ring geometry
  const rings = useMemo(() => {
    const arr = [];
    for (let r = 1; r <= 8; r++) {
      const radius = r * 0.55;
      const segs = r < 4 ? 64 : 128;
      const geo = new THREE.TorusGeometry(radius, 0.008 + (r === 8 ? 0.012 : 0), 8, segs);
      arr.push({ geo, radius, r });
    }
    return arr;
  }, []);

  // Petal geometry (using small tori at positions)
  const petals = useMemo(() => {
    const arr = [];
    [2, 3, 4, 5, 6].forEach(ringIdx => {
      const radius = ringIdx * 0.55;
      const count  = ringIdx * 6;
      for (let p = 0; p < count; p++) {
        const angle = (p / count) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        arr.push({ x, y, angle, ringIdx });
      }
    });
    return arr;
  }, []);

  // Particles
  const { positions, opacities } = useMemo(() => {
    const count = 300;
    const pos = new Float32Array(count * 3);
    const ops = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const radius = Math.random() * 4.5 + 0.5;
      const angle  = Math.random() * Math.PI * 2;
      pos[i * 3]     = Math.cos(angle) * radius;
      pos[i * 3 + 1] = Math.sin(angle) * radius;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.8;
      ops[i] = Math.random();
    }
    return { positions: pos, opacities: ops };
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.z = t * 0.04;
      if (mouse) {
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x, mouse.current.y * 0.3, 0.03
        );
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y, mouse.current.x * 0.3, 0.03
        );
      }
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.z = -t * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Rings */}
      {rings.map(({ geo, r }) => (
        <mesh key={r} geometry={geo}>
          <meshStandardMaterial
            color={r % 2 === 0 ? goldColor : wineColor}
            emissive={goldColor}
            emissiveIntensity={r === 8 ? 0.4 : 0.1}
            transparent
            opacity={r === 1 ? 0.9 : 0.5 + r * 0.04}
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>
      ))}

      {/* Petal dots */}
      {petals.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, 0]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial
            color={goldColor}
            emissive={goldColor}
            emissiveIntensity={0.3}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      ))}

      {/* Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color={goldColor}
          size={0.025}
          transparent
          opacity={0.6}
          sizeAttenuation
        />
      </points>

      {/* Lighting */}
      <ambientLight intensity={0.2} />
      <pointLight position={[3, 3, 3]} color="#E8C97A" intensity={1.5} />
      <pointLight position={[-3, -3, 2]} color="#722F37" intensity={0.8} />
      <pointLight position={[0, 0, 5]} color="#F5F0E8" intensity={0.4} />
    </group>
  );
}

/* Abstract Hair Sculpture */
export function HairSculpture() {
  const groupRef = useRef();

  const curves = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 12; i++) {
      const phase = (i / 12) * Math.PI * 2;
      const points = [];
      for (let t = 0; t <= 1; t += 0.02) {
        const x = Math.sin(phase + t * Math.PI * 3) * (1 + i * 0.08);
        const y = t * 4 - 2;
        const z = Math.cos(phase * 1.5 + t * Math.PI * 2) * 0.5;
        points.push(new THREE.Vector3(x, y, z));
      }
      const curve = new THREE.CatmullRomCurve3(points);
      const geo = new THREE.TubeGeometry(curve, 40, 0.02, 6, false);
      arr.push(geo);
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {curves.map((geo, i) => (
        <mesh key={i} geometry={geo}>
          <meshStandardMaterial
            color={i % 3 === 0 ? '#C9A84C' : i % 3 === 1 ? '#722F37' : '#F5F0E8'}
            emissive={i % 2 === 0 ? '#8B6914' : '#4A0E14'}
            emissiveIntensity={0.2}
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>
      ))}
      <ambientLight intensity={0.3} />
      <pointLight position={[2, 3, 2]} color="#C9A84C" intensity={2} />
      <pointLight position={[-2, -2, 1]} color="#722F37" intensity={1} />
    </group>
  );
}

/* Abstract Mirror / Makeup Geometry */
export function MirrorSculpture() {
  const groupRef = useRef();
  const innerRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.4;
      groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.1;
    }
    if (innerRef.current) {
      innerRef.current.rotation.z = t * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer ring */}
      <mesh>
        <torusGeometry args={[1.5, 0.05, 16, 80]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.95} roughness={0.05} />
      </mesh>
      {/* Second ring */}
      <mesh>
        <torusGeometry args={[1.2, 0.03, 16, 80]} />
        <meshStandardMaterial color="#E8C97A" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Mirror disc */}
      <mesh rotation={[0, 0, 0]}>
        <circleGeometry args={[1.1, 64]} />
        <meshStandardMaterial
          color="#1a0a0d"
          metalness={0.95}
          roughness={0.02}
          envMapIntensity={1}
        />
      </mesh>
      {/* Inner decorative star */}
      <group ref={innerRef}>
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(angle) * 0.75, Math.sin(angle) * 0.75, 0.01]}>
              <circleGeometry args={[0.06, 8]} />
              <meshStandardMaterial color="#C9A84C" emissive="#C9A84C" emissiveIntensity={0.5} />
            </mesh>
          );
        })}
      </group>
      <ambientLight intensity={0.2} />
      <pointLight position={[2, 2, 3]} color="#E8C97A" intensity={2} />
      <pointLight position={[-2, -1, 2]} color="#F5F0E8" intensity={1} />
      <spotLight position={[0, 0, 4]} angle={0.4} color="#C9A84C" intensity={1.5} />
    </group>
  );
}

/* Location Pin Sculpture */
export function LocationPin() {
  const groupRef = useRef();
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
    }
  });
  return (
    <group ref={groupRef}>
      <mesh position={[0, 0.5, 0]}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial color="#800020" metalness={0.4} roughness={0.4} emissive="#4A0E14" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0, -0.2, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.3, 0.9, 16]} />
        <meshStandardMaterial color="#6B0F1A" metalness={0.3} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <ringGeometry args={[0.25, 0.35, 32]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.9} roughness={0.1} side={THREE.DoubleSide} />
      </mesh>
      <ambientLight intensity={0.4} />
      <pointLight position={[2, 2, 2]} color="#C9A84C" intensity={2} />
    </group>
  );
}

/* Central Signature Sculpture */
export function SignatureSculpture({ mouse }) {
  const groupRef = useRef();
  const ringsRef = useRef([]);

  const ringGeos = useMemo(() => {
    return [4, 3.2, 2.4, 1.6, 0.8].map(r => ({
      r,
      geo: new THREE.TorusGeometry(r, 0.012, 8, 128),
    }));
  }, []);

  const petals = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2;
      arr.push({
        x: Math.cos(angle) * 2.8,
        y: Math.sin(angle) * 2.8,
        angle,
      });
    }
    return arr;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.z = t * 0.05;
      if (mouse) {
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x, -mouse.current.y * 0.5, 0.05
        );
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y, mouse.current.x * 0.5, 0.05
        );
      }
    }
    ringsRef.current.forEach((ref, i) => {
      if (ref) ref.rotation.z = t * (0.1 + i * 0.05) * (i % 2 === 0 ? 1 : -1);
    });
  });

  return (
    <group ref={groupRef}>
      {ringGeos.map(({ r, geo }, i) => (
        <mesh
          key={i}
          ref={el => (ringsRef.current[i] = el)}
          geometry={geo}
        >
          <meshStandardMaterial
            color={i % 2 === 0 ? '#C9A84C' : '#722F37'}
            emissive={i % 2 === 0 ? '#8B6914' : '#4A0E14'}
            emissiveIntensity={0.3}
            metalness={0.8}
            roughness={0.2}
            transparent
            opacity={0.7 + i * 0.06}
          />
        </mesh>
      ))}
      {petals.map((p, i) => (
        <mesh key={`p-${i}`} position={[p.x, p.y, 0]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#C9A84C" emissive="#C9A84C" emissiveIntensity={0.5} metalness={0.9} roughness={0.1} />
        </mesh>
      ))}
      <mesh>
        <circleGeometry args={[0.3, 32]} />
        <meshStandardMaterial color="#C9A84C" emissive="#C9A84C" emissiveIntensity={0.6} metalness={0.95} roughness={0.05} />
      </mesh>
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} color="#E8C97A" intensity={2} />
      <pointLight position={[-5, -5, 3]} color="#722F37" intensity={1} />
      <pointLight position={[0, 0, 6]} color="#F5F0E8" intensity={0.5} />
    </group>
  );
}
