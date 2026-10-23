"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";

export default function Background3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 50;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 800;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 150;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particleColor = isDark ? 0x06b6d4 : 0x2563eb;

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.3,
      color: particleColor,
      transparent: true,
      opacity: isDark ? 0.6 : 0.4,
      blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    const onMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX - windowHalfX;
      mouseY = event.clientY - windowHalfY;
    };

    window.addEventListener('mousemove', onMouseMove);

    const clock = new THREE.Clock();

    const animate = () => {
      requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      particlesMesh.rotation.y = elapsedTime * 0.03;
      particlesMesh.rotation.x = elapsedTime * 0.015;

      targetX = mouseX * 0.03;
      targetY = mouseY * 0.03;
      
      camera.position.x += (targetX - camera.position.x) * 0.02;
      camera.position.y += (-targetY - camera.position.y) * 0.02;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      renderer.dispose();
    };
  }, [isDark]);

  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden bg-slate-50 dark:bg-[#050505]">
      <motion.div
        animate={{
          x: [0, 30, 0, -30, 0],
          y: [0, 20, -10, 10, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className={`absolute -top-[10%] -left-[20%] md:-left-[10%] w-[80vw] md:w-[50vw] h-[80vw] md:h-[50vw] rounded-full filter blur-[90px] md:blur-[120px] opacity-70 dark:opacity-35 ${
          isDark ? "bg-indigo-600" : "bg-blue-300"
        }`}
      />
      <motion.div
        animate={{
          x: [0, -30, 20, -20, 0],
          y: [0, -20, 30, -10, 0],
          scale: [1, 1.15, 0.85, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className={`absolute -bottom-[10%] -right-[20%] md:-right-[10%] w-[90vw] md:w-[60vw] h-[90vw] md:h-[60vw] rounded-full filter blur-[100px] md:blur-[140px] opacity-70 dark:opacity-30 ${
          isDark ? "bg-purple-800" : "bg-cyan-200"
        }`}
      />

      <div ref={mountRef} className="absolute inset-0 pointer-events-none" />
    </div>
  );
}