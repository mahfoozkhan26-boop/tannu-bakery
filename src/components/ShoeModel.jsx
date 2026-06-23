import React from 'react';
import { useGLTF } from '@react-three/drei';

export default function ShoeModel(props) {
  const { scene } = useGLTF('/shoe.glb');
  
  // Ensure the model casts and receives shadows
  React.useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene]);

  return <primitive object={scene} {...props} />;
}

useGLTF.preload('/shoe.glb');
