"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, isMobile ? 8.2 : 6.4);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const getPalette = () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      return isLight
        ? { primary: 0x1a73e8, secondary: 0x7c3aed, particle: 0x2563eb }
        : { primary: 0x60a5fa, secondary: 0xa78bfa, particle: 0x93c5fd };
    };

    const palette = getPalette();

    // Main floating 3D sculpture group (positioned right-of-center on desktop)
    const group = new THREE.Group();
    group.position.set(isMobile ? 0 : 1.75, isMobile ? 0.65 : 0.1, 0);
    scene.add(group);

    const outerGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: palette.primary,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    group.add(outerMesh);

    const innerGeo = new THREE.OctahedronGeometry(0.88, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: palette.secondary,
      wireframe: true,
      transparent: true,
      opacity: 0.48,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    const ringGeo = new THREE.TorusGeometry(2.15, 0.018, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: palette.primary,
      transparent: true,
      opacity: 0.28,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    ringMesh.rotation.y = Math.PI / 7;
    group.add(ringMesh);

    // Responsive ambient particle constellation
    const particleCount = isMobile ? 260 : 620;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: palette.particle,
      size: isMobile ? 0.045 : 0.036,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Smooth cursor + scroll parallax targets
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let scrollFactor = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      scrollFactor = Math.min(window.scrollY / 900, 1.5);
    };

    const handleResize = () => {
      const mobileNow = window.innerWidth < 768;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.position.z = mobileNow ? 8.2 : 6.4;
      camera.updateProjectionMatrix();
      group.position.set(mobileNow ? 0 : 1.75, mobileNow ? 0.65 : 0.1, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const themeObserver = new MutationObserver(() => {
      const next = getPalette();
      outerMat.color.setHex(next.primary);
      ringMat.color.setHex(next.primary);
      innerMat.color.setHex(next.secondary);
      particlesMat.color.setHex(next.particle);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.055;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.055;

      if (!reducedMotion) {
        outerMesh.rotation.y = elapsed * 0.16 + currentPointer.x * 0.45;
        outerMesh.rotation.x = elapsed * 0.1 + currentPointer.y * 0.35;

        innerMesh.rotation.y = -elapsed * 0.28 + currentPointer.x * 0.6;
        innerMesh.rotation.z = elapsed * 0.18;

        ringMesh.rotation.z = elapsed * 0.12;
        ringMesh.rotation.y = Math.PI / 7 + currentPointer.x * 0.25;

        particles.rotation.y = elapsed * 0.025 + currentPointer.x * 0.08;
        particles.rotation.x = currentPointer.y * 0.06;

        group.position.y = (window.innerWidth < 768 ? 0.65 : 0.1) + Math.sin(elapsed * 0.9) * 0.14 - scrollFactor * 0.45;
        camera.position.x = currentPointer.x * 0.28;
        camera.position.y = currentPointer.y * 0.22;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      themeObserver.disconnect();

      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="three-backdrop" aria-hidden="true" />;
}
