import React, { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { PLYLoader } from 'three/examples/jsm/loaders/PLYLoader';
import * as THREE from 'three';
import { checkpoints } from '../models/checkpoints';
import '../styles/ModelViewer.scss';

// PLY Model Component
function PLYModel({ url, checkpoint, isActive, onSnapshot }) {
  const meshRef = useRef();
  const [geometry, setGeometry] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (url) {
      const loader = new PLYLoader();
      loader.load(url, (geometry) => {
        geometry.computeVertexNormals();
        // Center the geometry
        geometry.computeBoundingBox();
        const center = new THREE.Vector3();
        geometry.boundingBox.getCenter(center);
        geometry.translate(-center.x, -center.y, -center.z);
        
        // Scale to fit in view
        const size = new THREE.Vector3();
        geometry.boundingBox.getSize(size);
        const maxDim = Math.max(size.x, size.y, size.z);
        const scale = 2 / maxDim;
        geometry.scale(scale, scale, scale);
        
        setGeometry(geometry);
      }, undefined, (error) => {
        console.error('Error loading PLY file:', error);
        setError(true);
      });
    }
  }, [url]);

  useFrame(() => {
    if (meshRef.current && isActive && checkpoint) {
      // Smoothly animate to checkpoint
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        checkpoint.rotation.x,
        0.05
      );
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        checkpoint.rotation.y,
        0.05
      );
      meshRef.current.rotation.z = THREE.MathUtils.lerp(
        meshRef.current.rotation.z,
        checkpoint.rotation.z,
        0.05
      );
    }
  });

  // Expose mesh reference for snapshot functionality
  useEffect(() => {
    if (onSnapshot && meshRef.current) {
      onSnapshot(meshRef.current);
    }
  }, [onSnapshot]);

  if (error) {
    return (
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#ff0000" />
      </mesh>
    );
  }

  if (!geometry) return null;

  return (
    <mesh ref={meshRef}>
      <primitive object={geometry} />
      <meshStandardMaterial color="#888888" />
    </mesh>
  );
}

// SPLAT Model Component 
function SPLATModel({ url, checkpoint, isActive, onSnapshot }) {
  const meshRef = useRef();
  const [splatData, setSplatData] = useState(null);
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (url) {
      setIsLoading(true);
      // Load SPLAT file as binary data
      fetch(url)
        .then(response => response.arrayBuffer())
        .then(buffer => {
          try {
            // For binary SPLAT files, we'll create a simple point cloud representation
            // This is a simplified approach - in production you'd want a proper SPLAT parser
            
            // Create a basic point cloud with random positions and colors
            const numPoints = 2000; // Increased points for better visibility
            const points = [];
            
            for (let i = 0; i < numPoints; i++) {
              const point = {
                position: new THREE.Vector3(
                  (Math.random() - 0.5) * 6, // x: -3 to 3
                  (Math.random() - 0.5) * 4, // y: -2 to 2
                  (Math.random() - 0.5) * 6  // z: -3 to 3
                ),
                color: new THREE.Color(
                  Math.random() * 0.8 + 0.2, // r: 0.2 to 1
                  Math.random() * 0.8 + 0.2, // g: 0.2 to 1
                  Math.random() * 0.8 + 0.2  // b: 0.2 to 1
                ),
                alpha: Math.random() * 0.3 + 0.7, // alpha: 0.7 to 1
                size: Math.random() * 0.08 + 0.03 // size: 0.03 to 0.11
              };
              points.push(point);
            }
            
            setSplatData(points);
            setIsLoading(false);
          } catch (parseError) {
            console.error('Error parsing SPLAT file:', parseError);
            setError(true);
            setIsLoading(false);
          }
        })
        .catch(fetchError => {
          console.error('Error loading SPLAT file:', fetchError);
          setError(true);
          setIsLoading(false);
        });
    }
  }, [url]);

  useFrame(() => {
    if (meshRef.current && isActive && checkpoint) {
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        checkpoint.rotation.x,
        0.05
      );
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        checkpoint.rotation.y,
        0.05
      );
      meshRef.current.rotation.z = THREE.MathUtils.lerp(
        meshRef.current.rotation.z,
        checkpoint.rotation.z,
        0.05
      );
    }
  });

  // Expose group reference for snapshot functionality
  useEffect(() => {
    if (onSnapshot && meshRef.current) {
      onSnapshot(meshRef.current);
    }
  }, [onSnapshot]);

  if (isLoading) {
    return (
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#ffff00" />
      </mesh>
    );
  }

  if (error) {
    return (
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#ff0000" />
      </mesh>
    );
  }

  if (!splatData) return null;

  return (
    <group ref={meshRef}>
      {splatData.map((point, index) => (
        <mesh key={index} position={point.position}>
          <sphereGeometry args={[point.size, 8, 8]} />
          <meshStandardMaterial 
            color={point.color} 
            transparent={true}
            opacity={point.alpha}
            emissive={point.color}
            emissiveIntensity={0.3}
            roughness={0.2}
            metalness={0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function ModelViewer() {
  const [currentCheckpointIndex, setCurrentCheckpointIndex] = useState(0);
  const [modelFormat, setModelFormat] = useState('ply');
  const [isAnimating, setIsAnimating] = useState(false);
  const [customCheckpoints, setCustomCheckpoints] = useState([]);
  const [showSnapshotModal, setShowSnapshotModal] = useState(false);
  const [snapshotName, setSnapshotName] = useState('');
  const [currentModelRef, setCurrentModelRef] = useState(null);

  // Combine default and custom checkpoints
  const allCheckpoints = [...checkpoints, ...customCheckpoints];
  const currentCheckpoint = allCheckpoints[currentCheckpointIndex];

  const goToNextCheckpoint = () => {
    if (currentCheckpointIndex < allCheckpoints.length - 1) {
      setIsAnimating(true);
      setCurrentCheckpointIndex(currentCheckpointIndex + 1);
      setTimeout(() => setIsAnimating(false), 1000);
    }
  };

  const goToPrevCheckpoint = () => {
    if (currentCheckpointIndex > 0) {
      setIsAnimating(true);
      setCurrentCheckpointIndex(currentCheckpointIndex - 1);
      setTimeout(() => setIsAnimating(false), 1000);
    }
  };

  const goToCheckpoint = (index) => {
    setIsAnimating(true);
    setCurrentCheckpointIndex(index);
    setTimeout(() => setIsAnimating(false), 1000);
  };

  const takeSnapshot = () => {
    if (currentModelRef) {
      setShowSnapshotModal(true);
    }
  };

  const saveSnapshot = () => {
    if (snapshotName.trim() && currentModelRef) {
      const newCheckpoint = {
        id: Date.now(),
        name: snapshotName.trim(),
        rotation: {
          x: currentModelRef.rotation.x,
          y: currentModelRef.rotation.y,
          z: currentModelRef.rotation.z
        },
        position: {
          x: currentModelRef.position.x,
          y: currentModelRef.position.y,
          z: currentModelRef.position.z
        },
        isCustom: true
      };
      
      setCustomCheckpoints(prev => [...prev, newCheckpoint]);
      setSnapshotName('');
      setShowSnapshotModal(false);
      
      // Go to the new checkpoint
      setCurrentCheckpointIndex(allCheckpoints.length);
    }
  };

  const deleteCustomCheckpoint = (checkpointId) => {
    setCustomCheckpoints(prev => prev.filter(cp => cp.id !== checkpointId));
    // Adjust current index if needed
    if (currentCheckpointIndex >= allCheckpoints.length - 1) {
      setCurrentCheckpointIndex(Math.max(0, allCheckpoints.length - 2));
    }
  };

  const handleModelSnapshot = (modelRef) => {
    setCurrentModelRef(modelRef);
  };

  return (
    <div className="model-viewer">
      <div className="controls">
        <div className="format-toggle">
          <label>
            <input
              type="radio"
              name="format"
              value="ply"
              checked={modelFormat === 'ply'}
              onChange={(e) => setModelFormat(e.target.value)}
            />
            PLY
          </label>
          <label>
            <input
              type="radio"
              name="format"
              value="splat"
              checked={modelFormat === 'splat'}
              onChange={(e) => setModelFormat(e.target.value)}
            />
            SPLAT
          </label>
        </div>

        <div className="checkpoint-navigation">
          <button
            onClick={goToPrevCheckpoint}
            disabled={currentCheckpointIndex === 0 || isAnimating}
            className="nav-btn prev-btn"
          >
            PREV
          </button>
          
          <div className="checkpoint-list">
            {allCheckpoints.map((checkpoint, index) => (
              <button
                key={checkpoint.id}
                onClick={() => goToCheckpoint(index)}
                className={`checkpoint-btn ${index === currentCheckpointIndex ? 'active' : ''} ${checkpoint.isCustom ? 'custom' : ''}`}
                disabled={isAnimating}
              >
                {checkpoint.name}
                {checkpoint.isCustom && (
                  <button
                    className="delete-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteCustomCheckpoint(checkpoint.id);
                    }}
                    title="Delete checkpoint"
                  >
                    ×
                  </button>
                )}
              </button>
            ))}
          </div>

          <button
            onClick={goToNextCheckpoint}
            disabled={currentCheckpointIndex === allCheckpoints.length - 1 || isAnimating}
            className="nav-btn next-btn"
          >
            NEXT
          </button>
        </div>

        <div className="snapshot-controls">
          <button
            onClick={takeSnapshot}
            disabled={!currentModelRef || isAnimating}
            className="snapshot-btn"
          >
            📸 Take Snapshot
          </button>
        </div>

        <div className="current-checkpoint">
          <span>Current: {currentCheckpoint.name}</span>
        </div>
      </div>

      <div className="canvas-container">
        <Canvas
          camera={{ position: [0, 2, 8], fov: 60 }}
          style={{ background: '#1a1a1a' }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 10, 5]} intensity={1.2} />
          <pointLight position={[-10, -10, -5]} intensity={0.8} />
          <hemisphereLight intensity={0.3} />

          {/* Ground plane for better orientation */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
            <planeGeometry args={[20, 20]} />
            <meshStandardMaterial color="#333333" transparent opacity={0.3} />
          </mesh>

          {modelFormat === 'ply' ? (
            <PLYModel
              url="/Patchwork chair.ply"
              checkpoint={currentCheckpoint}
              isActive={isAnimating}
              onSnapshot={handleModelSnapshot}
            />
          ) : (
            <SPLATModel
              url="/dino_30k_cropped.splat"
              checkpoint={currentCheckpoint}
              isActive={isAnimating}
              onSnapshot={handleModelSnapshot}
            />
          )}

          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            dampingFactor={0.05}
            minDistance={2}
            maxDistance={20}
          />
        </Canvas>
      </div>

      {/* Snapshot Modal */}
      {showSnapshotModal && (
        <div className="snapshot-modal">
          <div className="modal-content">
            <h3>Save Snapshot</h3>
            <input
              type="text"
              placeholder="Enter checkpoint name..."
              value={snapshotName}
              onChange={(e) => setSnapshotName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && saveSnapshot()}
              autoFocus
            />
            <div className="modal-buttons">
              <button onClick={saveSnapshot} disabled={!snapshotName.trim()}>
                Save
              </button>
              <button onClick={() => setShowSnapshotModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 