import React from 'react';
import * as THREE from 'three';

interface CharacterProps {
  position: { x: number; y: number; z: number };
  clothingColors: {
    top: string;
    bottom: string;
  };
}

const Character: React.FC<CharacterProps> = ({ position, clothingColors }) => {
  // 頭部
  const headRadius = 0.1;
  // 胴体
  const torsoHeight = 0.3;
  const torsoWidth = 0.15;
  // 腕
  const armLength = 0.25;
  const armWidth = 0.05;
  // 脚
  const legLength = 0.3;
  const legWidth = 0.06;

  return (
    <group position={[position.x, position.y, position.z]}>
      {/* 頭部 */}
      <mesh position={[0, torsoHeight + headRadius, 0]}>
        <sphereGeometry args={[headRadius, 32, 32]} />
        <meshStandardMaterial
          color="#ffdbac"
          roughness={0.5}
          metalness={0.1}
        />
      </mesh>

      {/* 胴体（上半身） */}
      <mesh position={[0, torsoHeight / 2, 0]}>
        <boxGeometry args={[torsoWidth, torsoHeight, torsoWidth * 0.6]} />
        <meshStandardMaterial
          color={clothingColors.top}
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {/* 左腕 */}
      <mesh position={[-torsoWidth / 2 - armWidth / 2, torsoHeight - armLength / 2, 0]}>
        <boxGeometry args={[armWidth, armLength, armWidth]} />
        <meshStandardMaterial
          color={clothingColors.top}
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {/* 右腕 */}
      <mesh position={[torsoWidth / 2 + armWidth / 2, torsoHeight - armLength / 2, 0]}>
        <boxGeometry args={[armWidth, armLength, armWidth]} />
        <meshStandardMaterial
          color={clothingColors.top}
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {/* 左脚 */}
      <mesh position={[-legWidth, 0, 0]}>
        <boxGeometry args={[legWidth, legLength, legWidth]} />
        <meshStandardMaterial
          color={clothingColors.bottom}
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {/* 右脚 */}
      <mesh position={[legWidth, 0, 0]}>
        <boxGeometry args={[legWidth, legLength, legWidth]} />
        <meshStandardMaterial
          color={clothingColors.bottom}
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>
    </group>
  );
};

export default Character;