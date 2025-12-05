import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Leaf {
  position: THREE.Vector3;
  rotation: number;
  rotationSpeed: number;
  fallSpeed: number;
  swayOffset: number;
  swaySpeed: number;
  swayAmount: number;
}

const FallingLeaves3D = ({ count = 100 }: { count?: number }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  
  const leaves = useMemo<Leaf[]>(() => {
    return Array.from({ length: count }, () => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 20,
        Math.random() * 10,
        (Math.random() - 0.5) * 20
      ),
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      fallSpeed: 0.01 + Math.random() * 0.02,
      swayOffset: Math.random() * Math.PI * 2,
      swaySpeed: 0.5 + Math.random() * 0.5,
      swayAmount: 0.5 + Math.random() * 0.5,
    }));
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    if (!meshRef.current) return;

    leaves.forEach((leaf, i) => {
      // Update position
      leaf.position.y -= leaf.fallSpeed;
      leaf.position.x += Math.sin(state.clock.elapsedTime * leaf.swaySpeed + leaf.swayOffset) * 0.01 * leaf.swayAmount;
      leaf.position.z += Math.cos(state.clock.elapsedTime * leaf.swaySpeed * 0.7 + leaf.swayOffset) * 0.01 * leaf.swayAmount;
      
      // Reset when below ground
      if (leaf.position.y < -2) {
        leaf.position.y = 10;
        leaf.position.x = (Math.random() - 0.5) * 20;
        leaf.position.z = (Math.random() - 0.5) * 20;
      }

      // Update rotation
      leaf.rotation += leaf.rotationSpeed;

      // Set instance matrix
      dummy.position.copy(leaf.position);
      dummy.rotation.set(
        Math.sin(state.clock.elapsedTime + i) * 0.5,
        leaf.rotation,
        Math.cos(state.clock.elapsedTime + i) * 0.5
      );
      dummy.scale.setScalar(0.08);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial 
        color="#E67E22"
        side={THREE.DoubleSide}
        transparent
        opacity={0.8}
      />
    </instancedMesh>
  );
};

export default FallingLeaves3D;
