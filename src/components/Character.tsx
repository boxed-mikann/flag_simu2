import React, { useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import { Group, MeshStandardMaterial } from 'three';
import { GLTF } from 'three-stdlib';

interface CharacterProps {
  position: { x: number; y: number; z: number };
  clothingColors: {
    top: string;
    bottom: string;
  };
}

// モデルのマテリアルの型定義
type GLTFResult = GLTF & {
  nodes: {
    Mesh_0: THREE.Mesh;
    // 他のメッシュがある場合はここに追加
  };
  materials: {
    Material: THREE.Material;
    // 他のマテリアルがある場合はここに追加
  };
};

const Character: React.FC<CharacterProps> = ({ position, clothingColors }) => {
  const group = useRef<Group>(null);
  // モデルのパスは、DevContainer内のパスを指定
  const { nodes, materials } = useGLTF('/models/character.glb') as GLTFResult;

  // 衣装の色を更新
  React.useEffect(() => {
    if (nodes && materials) {
      // トップスのマテリアルを更新
      if (nodes.Mesh_0.material instanceof MeshStandardMaterial) {
        nodes.Mesh_0.material.color.set(clothingColors.top);
      }
      // 必要に応じて他のパーツも更新
    }
  }, [clothingColors, nodes, materials]);

  return (
    <group ref={group} position={[position.x, position.y, position.z]}>
      <mesh
        geometry={nodes.Mesh_0.geometry}
        material={nodes.Mesh_0.material}
        scale={[0.5, 0.5, 0.5]} // スケールは適宜調整
      />
      {/* 必要に応じて他のメッシュを追加 */}
    </group>
  );
};

export default Character;

// GLTFモデルのプリロード設定
useGLTF.preload('/models/character.glb');