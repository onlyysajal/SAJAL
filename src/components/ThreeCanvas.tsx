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
    camera.position.set(0, 0, isMobile ? 9.8 : 7.8);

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
        ? {
            cyan: 0x0284c7,
            mint: 0x059669,
            particles: 0x0ea5e9,
            knotOpacity: 0.14,
            ringOpacity: 0.2,
            particleOpacity: 0.42,
          }
        : {
            cyan: 0x22d3ee,
            mint: 0x34d399,
            particles: 0x67e8f9,
            knotOpacity: 0.15,
            ringOpacity: 0.24,
            particleOpacity: 0.65,
          };
    };

    let palette = getPalette();

    // 1. Original Kinetic Knot Sculpture (right/upper orbital quadrant)
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(isMobile ? 0 : 2.6, isMobile ? 1.5 : 0.15, -1.8);
    scene.add(sculptureGroup);

    const knotGeo = new THREE.TorusKnotGeometry(1.42, 0.34, 96, 14, 2, 3);
    const knotWireGeo = new THREE.WireframeGeometry(knotGeo);
    const knotMat = new THREE.LineBasicMaterial({
      color: palette.cyan,
      transparent: true,
      opacity: palette.knotOpacity,
    });
    const knotMesh = new THREE.LineSegments(knotWireGeo, knotMat);
    sculptureGroup.add(knotMesh);

    const haloGeo = new THREE.TorusGeometry(2.55, 0.012, 8, 108);
    const haloMat = new THREE.MeshBasicMaterial({
      color: palette.mint,
      transparent: true,
      opacity: palette.ringOpacity,
    });
    const haloRing = new THREE.Mesh(haloGeo, haloMat);
    haloRing.rotation.set(Math.PI * 0.4, 0.3, 0);
    sculptureGroup.add(haloRing);

    const orbitDotGeo = new THREE.OctahedronGeometry(0.11, 0);
    const orbitDotMat = new THREE.MeshBasicMaterial({
      color: palette.cyan,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });
    const orbitSatellite = new THREE.Mesh(orbitDotGeo, orbitDotMat);
    sculptureGroup.add(orbitSatellite);

    // 2. Dual-Tone Star & Particle Constellation
    const starCount = isMobile ? 150 : 320;
    const starPositions = new Float32Array(starCount * 3);
    const starSeeds = new Float32Array(starCount);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 18;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
      starSeeds[i] = Math.random() * Math.PI * 2;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: palette.particles,
      size: isMobile ? 0.055 : 0.045,
      transparent: true,
      opacity: palette.particleOpacity,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const observer = new MutationObserver(() => {
      palette = getPalette();
      knotMat.color.setHex(palette.cyan);
      knotMat.opacity = palette.knotOpacity;
      haloMat.color.setHex(palette.mint);
      haloMat.opacity = palette.ringOpacity;
      orbitDotMat.color.setHex(palette.cyan);
      starMat.color.setHex(palette.particles);
      starMat.opacity = palette.particleOpacity;
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let targetScroll = window.scrollY;
    let currentScroll = window.scrollY;

    const onPointerMove = (e: PointerEvent) => {
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      targetScroll = window.scrollY;
    };

    const onResize = () => {
      const mobileNow = window.innerWidth < 768;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.position.z = mobileNow ? 9.8 : 7.8;
      camera.updateProjectionMatrix();
      sculptureGroup.position.x = mobileNow ? 0 : 2.6;
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();
      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;
      currentScroll += (targetScroll - currentScroll) * 0.06;

      if (!reducedMotion) {
        const scrollRatio = Math.min(currentScroll / 1600, 1.6);

        knotMesh.rotation.y = elapsed * 0.16 + currentPointer.x * 0.35;
        knotMesh.rotation.x = elapsed * 0.1 - currentPointer.y * 0.25 + scrollRatio * 0.45;
        haloRing.rotation.z = elapsed * 0.22;

        const orbitAngle = elapsed * 0.75;
        orbitSatellite.position.set(
          Math.cos(orbitAngle) * 2.55,
          Math.sin(orbitAngle) * 1.1,
          Math.sin(orbitAngle) * 1.25
        );
        orbitSatellite.rotation.y = elapsed * 1.5;

        sculptureGroup.position.y =
          (window.innerWidth < 768 ? 1.5 : 0.15) +
          Math.sin(elapsed * 0.85) * 0.12 -
          scrollRatio * 0.55;

        stars.rotation.y = elapsed * 0.015 + currentPointer.x * 0.08;
        stars.rotation.x = currentPointer.y * 0.05;

        const posAttr = starGeo.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < starCount; i++) {
          const idx = i * 3 + 1;
          posAttr.array[idx] += Math.sin(elapsed * 0.75 + starSeeds[i]) * 0.0012;
        }
        posAttr.needsUpdate = true;

        camera.position.x = currentPointer.x * 0.35;
        camera.position.y = currentPointer.y * 0.22;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderFrame);
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      knotGeo.dispose();
      knotWireGeo.dispose();
      knotMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      orbitDotGeo.dispose();
      orbitDotMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="scene-backdrop" aria-hidden="true">
      <div className="ambient-radial ambient-radial--top" />
      <div className="ambient-radial ambient-radial--bottom" />
      <div className="dot-matrix-overlay" />
      <div ref={mountRef} className="three-canvas-layer" />
    </div>
  );
}
