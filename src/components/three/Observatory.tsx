"use client";

// The Observatory — a blocky landmark at the end of the central avenue (z ≈ -20). Walk
// or `goto observatory` to it and the finale triggers. Stepped podium + tower + a domed
// top with a glowing aperture; a warm interior light gives it presence at night.

const STONE = "#cdd3dd";
const STONE_DARK = "#9aa3b2";
const DOME = "#dfe6f0";

function mat(color: string) {
  return <meshStandardMaterial color={color} roughness={1} metalness={0} flatShading />;
}

export default function Observatory() {
  return (
    <group position={[0, 0, -20]}>
      {/* Stepped podium (a small hill of blocks) */}
      <mesh position={[0, 0.3, 0]} receiveShadow castShadow>
        <boxGeometry args={[10, 0.6, 10]} />
        {mat(STONE_DARK)}
      </mesh>
      <mesh position={[0, 0.9, 0]} receiveShadow castShadow>
        <boxGeometry args={[8, 0.6, 8]} />
        {mat(STONE)}
      </mesh>
      <mesh position={[0, 1.5, 0]} receiveShadow castShadow>
        <boxGeometry args={[6, 0.6, 6]} />
        {mat(STONE_DARK)}
      </mesh>

      {/* Tower */}
      <mesh position={[0, 4, 0]} receiveShadow castShadow>
        <boxGeometry args={[4, 4, 4]} />
        {mat(STONE)}
      </mesh>

      {/* Domed top — stacked shrinking blocks (blocky dome) */}
      <mesh position={[0, 6.4, 0]} castShadow>
        <boxGeometry args={[4.2, 0.8, 4.2]} />
        {mat(DOME)}
      </mesh>
      <mesh position={[0, 7.0, 0]} castShadow>
        <boxGeometry args={[3.2, 0.7, 3.2]} />
        {mat(DOME)}
      </mesh>
      <mesh position={[0, 7.5, 0]} castShadow>
        <boxGeometry args={[2.2, 0.6, 2.2]} />
        {mat(DOME)}
      </mesh>
      {/* Glowing aperture / lens */}
      <mesh position={[0, 7.5, 1.1]}>
        <boxGeometry args={[0.8, 0.8, 0.4]} />
        <meshStandardMaterial color="#bfe0ff" emissive="#bfe0ff" emissiveIntensity={2} />
      </mesh>

      {/* Warm interior glow */}
      <pointLight position={[0, 5, 0]} intensity={6} distance={16} color="#ffd9a0" />
    </group>
  );
}
