import { useEffect, useRef, forwardRef, useImperativeHandle, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass';
import { GlitchPass } from 'three/examples/jsm/postprocessing/GlitchPass';
import { DotScreenPass } from 'three/examples/jsm/postprocessing/DotScreenPass';

// Componente SphereAnimation con forwardRef para permitir referencias
const SphereAnimation = forwardRef(function SphereAnimation(props, ref) {
  const {
    width = '100%',
    height = '100%',
    sphereColor = 0x2da37a,
    lightColor = 0xFFFFFF,
    wireframe = false,
    opacity = 1.0
  } = props;
  
  // Usar useState para los parámetros que pueden cambiar dinámicamente
  const [deformAmount, setDeformAmount] = useState(props.deformAmount || 0.3);
  const [rotationSpeed, setRotationSpeed] = useState(props.rotationSpeed || 0.5);

  // Referencias para el contenedor y elementos de Three.js
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const sphereRef = useRef(null);
  const composerRef = useRef(null);
  const requestRef = useRef(null);
  const controlsRef = useRef(null);

  // Exponer métodos que pueden ser llamados desde fuera del componente
  useImperativeHandle(ref, () => ({
    // Método para actualizar la posición/rotación basado en el movimiento del mouse
    updateFromMousePosition: (x, y) => {
      if (sphereRef.current) {
        // Aplicar rotación basada en la posición del mouse
        sphereRef.current.rotation.x = y * Math.PI * 0.005;
        sphereRef.current.rotation.y = x * Math.PI * 0.005;
        
        // Aplicar deformación basada en la posición del mouse
        const vertices = sphereRef.current.geometry.attributes.position.array;
        const originalVertices = sphereRef.current.geometry.userData.originalPositions;
        
        for (let i = 0; i < vertices.length; i += 3) {
          // Factor de deformación basado en la posición del mouse
          const mouseDeform = (Math.abs(x) + Math.abs(y)) * deformAmount * 0.5;
          
          // Aplicar deformación
          vertices[i] = originalVertices[i] + (Math.random() - 0.5) * mouseDeform;
          vertices[i + 1] = originalVertices[i + 1] + (Math.random() - 0.5) * mouseDeform;
          vertices[i + 2] = originalVertices[i + 2] + (Math.random() - 0.5) * mouseDeform;
        }
        
        sphereRef.current.geometry.attributes.position.needsUpdate = true;
      }
    },
    
    // Método para actualizar parámetros como deformación y velocidad de rotación
    updateParams: (newDeformAmount, newRotationSpeed) => {
      if (sphereRef.current) {
        // Actualizar estados en lugar de reasignar constantes
        setDeformAmount(newDeformAmount);
        setRotationSpeed(newRotationSpeed * 0.005);
        
        // Aplicamos algo de deformación aleatoria para reflejar el cambio de inmediato
        const vertices = sphereRef.current.geometry.attributes.position.array;
        const originalVertices = sphereRef.current.geometry.userData.originalPositions;
        
        for (let i = 0; i < vertices.length; i += 3) {
          vertices[i] = originalVertices[i] + (Math.random() - 0.5) * newDeformAmount;
          vertices[i + 1] = originalVertices[i + 1] + (Math.random() - 0.5) * newDeformAmount;
          vertices[i + 2] = originalVertices[i + 2] + (Math.random() - 0.5) * newDeformAmount;
        }
        
        sphereRef.current.geometry.attributes.position.needsUpdate = true;
      }
    }
  }));

  useEffect(() => {
    if (!mountRef.current) return;

    // Inicializar la escena
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    
    // Configurar cámara
    const camera = new THREE.PerspectiveCamera(
      75, 
      mountRef.current.clientWidth / mountRef.current.clientHeight, 
      0.1, 
      1000
    );
    camera.position.z = 3.2;
    cameraRef.current = camera;
    
    // Configurar renderizador
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true,
      alpha: true
    });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setClearColor(0x2da37a, 0); // Fondo transparente
    rendererRef.current = renderer;
    
    // Agregar el renderer al DOM
    mountRef.current.appendChild(renderer.domElement);
    
    // Crear la geometría de la esfera
    const geometry = new THREE.SphereGeometry(2, 64, 64);
    
    // Guardar las posiciones originales para la deformación
    const positions = geometry.attributes.position.array.slice();
    geometry.userData = { originalPositions: positions };
    
    // Crear material de la esfera
    const material = new THREE.MeshStandardMaterial({ 
      color: sphereColor,
      wireframe: wireframe,
      transparent: true,
      opacity: opacity,
      emissive: sphereColor,
      emissiveIntensity: 0.7,
      roughness: 0.1,
      metalness: 0.3
    });
    
    // Crear la malla de la esfera
    const sphere = new THREE.Mesh(geometry, material);
    sphereRef.current = sphere;
    scene.add(sphere);
    
    // Agregar luces
    const ambientLight = new THREE.AmbientLight(0x2da37a, 1);
    scene.add(ambientLight);
    
    const pointLight = new THREE.PointLight(lightColor, 1);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);
    
    // Configurar controles para la cámara
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.0005;
    controls.rotateSpeed = 0.00005;
    controlsRef.current = controls;
    
    // Configurar post-procesado
    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);
    
    // Agregar bloom para el brillo
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.5,  // Intensidad
      0.4,  // Radio
      0.5   // Threshold
    );
    composer.addPass(bloomPass);
    
    // Efecto de pantalla punteada sutil
    const dotScreenPass = new DotScreenPass();
    dotScreenPass.uniforms['scale'].value = 4;
    dotScreenPass.enabled = wireframe;
    composer.addPass(dotScreenPass);
    
    composerRef.current = composer;
    
    // Función para actualizar la animación
    const animate = () => {
      if (sphereRef.current) {
        // Rotar la esfera
        sphereRef.current.rotation.x += rotationSpeed * 0.5;
        sphereRef.current.rotation.y += rotationSpeed;
        
        // Aplicar deformación sutil
        if (deformAmount > 0) {
          const vertices = sphereRef.current.geometry.attributes.position.array;
          const originalVertices = sphereRef.current.geometry.userData.originalPositions;
          
          for (let i = 0; i < vertices.length; i += 3) {
            // Restauramos posición y aplicamos deformación más suave
            vertices[i] = originalVertices[i] + (Math.random() - 0.5) * deformAmount * 0.5;
            vertices[i + 1] = originalVertices[i + 1] + (Math.random() - 0.5) * deformAmount * 0.5;
            vertices[i + 2] = originalVertices[i + 2] + (Math.random() - 0.5) * deformAmount * 0.5;
          }
          
          sphereRef.current.geometry.attributes.position.needsUpdate = true;
        }
      }
      
      // Actualizar controles
      if (controlsRef.current) controlsRef.current.update();
      
      // Renderizar la escena con efectos
      if (composerRef.current) composerRef.current.render();
      
      // Programar próximo frame
      requestRef.current = requestAnimationFrame(animate);
    };
    
    // Iniciar la animación
    animate();
    
    // Función para manejar el cambio de tamaño
    const handleResize = () => {
      if (!mountRef.current || !cameraRef.current || !rendererRef.current || !composerRef.current) return;
      
      const width = mountRef.current.clientWidth;
      const height = mountRef.current.clientHeight;
      
      // Actualizar cámara
      cameraRef.current.aspect = width / height;
      cameraRef.current.updateProjectionMatrix();
      
      // Actualizar renderizador y composer
      rendererRef.current.setSize(width, height);
      composerRef.current.setSize(width, height);
    };
    
    // Agregar listener para resize
    window.addEventListener('resize', handleResize);
    
    // Cleanup al desmontar
    return () => {
      window.removeEventListener('resize', handleResize);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      if (mountRef.current && rendererRef.current) {
        mountRef.current.removeChild(rendererRef.current.domElement);
      }
    };
  }, [deformAmount, rotationSpeed, sphereColor, lightColor, wireframe, opacity]);

  return (
    <div 
      ref={mountRef} 
      style={{ 
        width, 
        height, 
        position: 'relative',
        overflow: 'hidden'
      }}
    />
  );
});

export default SphereAnimation;
